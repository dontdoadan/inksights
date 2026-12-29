# Supabase backup

Weekly encrypted backup of the INKSIGHTS Supabase project, run by
GitHub Actions (`.github/workflows/supabase-backup.yml`).

## Why this exists

Checked live on 27 December 2026: the project has no point-in-time
recovery and no listed managed backup, which is consistent with the
free tier. The repository also cannot rebuild the database on its own
(the live schema is roughly double what the migrations describe). So
until now, if the database were lost or damaged, there was no copy to
restore from.

This workflow is Batch 0 of the Supabase cleanup plan: a backup that
exists outside Supabase, proven restorable, before any cleanup batch
deletes or archives anything. Batch A cleanup waits for a verified
backup artifact from this workflow.

The backup is a logical dump in three files, encrypted before it is
stored as a GitHub Actions artifact:

- `roles.sql` — database roles
- `schema.sql` — tables and structure (no rows)
- `data.sql` — the rows
- `MANIFEST.txt` — date, file sizes, checksums and restore order

## One-time setup (Daniel)

Three secrets are needed. Add them in this repository under
**Settings → Secrets and variables → Actions → New repository secret**.
Never paste any of these values into chat, issues or pull requests.

### 1. `SUPABASE_ACCESS_TOKEN`

Create a **new** Supabase personal access token for GitHub Actions
(Dashboard → your account → Access Tokens → generate new token):

- Scope it to the **INKSIGHTS project only**.
- Grant **Read only** on: **Project settings**, **API keys** and
  **API key secrets**. Those are the permissions the Supabase CLI
  needs to link a project, per Supabase's token documentation.
- Do not reuse the read-only review token, and do not create a
  legacy full-access token. A separate token means this one can be
  revoked on its own.

If the workflow fails at the "Link Supabase project" step with a
permission error, check the token scope first: right project, and
all three permissions above set to Read only.

### 2. `SUPABASE_DB_PASSWORD`

The database password for the project (Dashboard → Project Settings
→ Database). If you do not know it, reset it there.

Warning: resetting the database password changes it for anything
else using the old one. Nothing else is known to use it directly
(the website and functions use API keys, not the database password),
but if a reset breaks something unexpected, this is the first place
to look.

### 3. `BACKUP_ENCRYPTION_PASSPHRASE`

Invent a long passphrase (four or more random words, or use your
password manager's generator) and store it in your password manager
before adding it as the secret.

This passphrase is the only key to every backup artifact. GitHub
cannot recover it and neither can Muse. **Losing it means every
backup is unreadable.** Treat it like the database password itself.

## Run the first backup

1. Merge the pull request that adds this workflow (after the three
   secrets above are added).
2. In GitHub, go to **Actions → Supabase backup → Run workflow**.
3. Wait for the run to go green, then open it and download the
   `supabase-backup-<timestamp>` artifact.

After that, the workflow also runs automatically every Monday at
03:23 UTC. Artifacts are kept for 90 days, then GitHub deletes them,
so download any artifact you want to keep longer.

## Decrypt a backup

```bash
gpg --decrypt supabase-backup-<timestamp>.tar.gz.gpg > supabase-backup.tar.gz
tar -xzf supabase-backup.tar.gz
ls backup/
```

GPG will prompt for the passphrase. Check `backup/MANIFEST.txt`
checksums against the files before trusting them:

```bash
cd backup && sha256sum roles.sql schema.sql data.sql
```

## Restore

Restore into a **new or throwaway project first**, never straight
over production. Order matters: roles, then schema, then data.

```bash
psql "<connection-string>" --single-transaction --file roles.sql
psql "<connection-string>" --single-transaction --file schema.sql
psql "<connection-string>" --single-transaction \
  --command 'SET session_replication_role = replica' --file data.sql
```

The `session_replication_role` setting stops foreign-key triggers
from rejecting rows that arrive before the rows they reference. It
needs a privileged database role, which the project's `postgres`
role has.

## Restore proof (before Batch A cleanup)

A backup that has never been restored is a hope, not a backup.
Before the Batch A test-data cleanup runs:

1. Run the workflow manually and download the artifact.
2. Decrypt it and check the manifest checksums match.
3. Restore it into a throwaway local Postgres or a temporary
   Supabase project.
4. Run the preflight counts and confirm they match the live counts
   recorded in the cleanup plan.
5. Only then approve running Batch A.

## What is not included

- **Storage files.** A database dump does not include Supabase
  Storage objects. As of 27 December 2026 there is one object
  (about 30 KB) in the private `audit-sources` bucket. Download it
  manually from Dashboard → Storage and keep it with the passphrase
  records. Revisit this if storage starts holding client files.
- **Edge function code and secrets.** Function code should live in
  this repo; secrets live in Supabase and in your password manager,
  not in backups.
- **Auth users** are only partly covered by a logical dump of the
  public schema. The platform owner/admin records are in
  `platform_admins`; the underlying auth accounts would need
  recreating after a full project loss.

## When to upgrade

This £0 route is right while the project is pre-revenue. When the
first £395 audit is paid, move to Supabase Pro ($25/month at the
time of writing): daily managed backups kept 7 days, and the
project stops pausing. Keep this workflow running either way — an
encrypted copy outside Supabase protects against mistakes that
managed backups faithfully preserve, such as an accidental delete.

Point-in-time recovery (about $100/month on top of Pro) is not
justified until client data loss would cost more than that.

## Rotation

- **Access token:** revoke and recreate the GitHub Actions token if
  it is ever exposed, and update the `SUPABASE_ACCESS_TOKEN` secret.
  Old artifacts are unaffected.
- **Database password:** resetting it means updating the
  `SUPABASE_DB_PASSWORD` secret, or the next run fails at link/dump.
- **Passphrase:** changing `BACKUP_ENCRYPTION_PASSPHRASE` only
  affects new artifacts. Keep every old passphrase in your password
  manager for as long as artifacts encrypted with it exist
  (90 days in GitHub, longer for any you downloaded).
