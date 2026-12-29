# Concurrent generation and publication

Use this protocol for every journal worker. Workers may prepare commits concurrently. Only the designated publisher may push.

## Isolation

1. Resolve `origin`'s default branch. Choose a unique worker ID of lowercase letters, digits, and hyphens. Fetch with `git fetch --no-write-fetch-head origin` into `refs/journal-workers/<worker-id>/base`, then resolve that ref to an immutable commit OID. Use the same worker namespace for publication and verification refs.
2. Create a unique temporary directory and detached worktree at that OID. Use only this worktree for duplicate detection, entry editing, validation, staging, and commits.
3. Keep any retrieved source material in a separate unique temporary directory outside Git. Never stage it.
4. Never switch, reset, stage, clean, stash, or edit the caller's checkout. Never use `FETCH_HEAD`, a mutable remote-tracking ref, or another worker's files as publication state.

Retry only recognized Git administrative lock contention after a short bounded delay. Do not reinterpret authentication, network, validation, or merge errors as contention.

## Commit

Validate the entry, stage only that entry, inspect the staged diff, and commit it. One worker commit contains exactly one URL's journal work. Keep a copy of the completed notes-only entry outside the worktree until publication succeeds so it can be reapplied if the remote advances.

For an update, record the entry path and its blob OID at the worker's base commit.

## Batch publication

**Batch workers** stop after committing. Return `ready` with the local commit OID, base OID, operation, original blob OID for updates, and cleanup details (worker ID, private ref/OID pairs, worktree and temporary paths). Leave the commit reachable in its detached worktree. Leave remote fields unset. Never push or claim publication. Workers with no changes clean up their own temporary resources before returning.

**The orchestrator** waits for every URL, including later waves. Report failures separately and continue with all ready entries. If none are ready, skip publication.

1. Follow Isolation with a unique publisher ID to fetch the latest primary branch and create a detached integration worktree. Use only Git objects from worker commits for integration.
2. In request order, confirm each worker commit has the reported base as its sole parent and changes only its reported journal entry. Check the canonical URL and path against the **current integration HEAD**, including earlier accepted entries. Skip a create as `superseded_by_existing` if its URL already exists. Block an occupied create path. For updates require the same unique URL, path, and original blob OID or report `update_conflict`.
3. Cherry-pick each eligible commit separately with `git cherry-pick <oid>`. Record the resulting HEAD for that URL. Never squash or merge. If integration fails, stop before pushing and preserve unpublished work as `publication_blocked`.
4. If no commits were accepted, skip the push. Otherwise verify the range from the fetched base contains exactly the accepted commits in order and each accepted URL occurs exactly once. Run **one** `git push origin HEAD:refs/heads/<primary>` from the integration worktree. Never force-push or retry the batch push. If rejected, preserve the unpublished commits and report the blocker. If the outcome is uncertain, check the remote before reporting status.
5. Fetch once into a fresh private verification ref. Apply the verification below to each resulting commit using that same snapshot. Report the published OIDs, which may differ from worker OIDs. Mark unverified results `publication_blocked` and retain recovery details. The orchestrator handles cleanup for handed-off workers and its integration checkout, preserving blocked or conflicting work.

## Single-link publication

Only a `single` worker follows this section.

Try at most five times:

1. Fetch the current primary branch into a new unique private ref and resolve its immutable OID.
2. Check the canonical URL in that tree. For a create, return `superseded_by_existing` if another worker published it. For an update, return `update_conflict` if the recorded entry blob changed.
3. If the remote OID is the parent of the local commit, use that commit. Otherwise create a fresh detached worktree at the new OID, install only the completed entry, validate, and create a replacement commit.
4. Push the candidate with an explicit destination using a normal fast-forward push. On a non-fast-forward rejection, retry from step 1. Never force-push, create a merge commit, or overwrite another entry.

If five races or a non-race error prevents publication, preserve the worktree and commit and return `publication_blocked` with their locations.

## Verify and clean up

After a successful push, fetch the primary branch into a new private verification ref. Confirm that its immutable OID contains the published commit and exactly one entry with the canonical URL.

Return a compact manifest with `url`, `status`, `entry_path`, `source_access`, `commit`, `remote_branch`, `remote_verified`, and a short guide or limitation. Valid statuses are `ready` (internal batch handoff only), `published`, `already_exists`, `superseded_by_existing`, `no_substantive_content`, `update_conflict`, and `publication_blocked`.

After successful verification, remove clean temporary worktrees, source files, completed-entry copies, and private refs. Run the cleanup helper from the caller's original checkout using its stable absolute path and the ref/OID pairs recorded by this worker:

```sh
/usr/bin/python3 -I /absolute/repo/.agents/skills/technical-reading-journal/scripts/cleanup_worker_refs.py <worker-id> <ref> <oid> [<ref> <oid> ...]
```

The helper deletes only the supplied refs in that worker namespace, atomically, and checks each recorded OID. Use the approved command prefix through the absolute script path, when available. If authorization is unavailable or cleanup fails, report the remaining refs in the manifest.

On this managed workstation, reuse the approved command spellings `git ls-remote`, `git fetch --no-write-fetch-head origin`, `git worktree add --detach`, `git add`, `git commit`, `git push origin`, and `git worktree remove`. Set the tool working directory instead of adding `git -C`. Run each privileged command separately so its prefix can match. Use the existing `python3 scripts/fetch_wechat.py` prefix for WeChat retrieval.

Preserve state for `publication_blocked` or `update_conflict`. Never include source text, full entries, or diffs in the manifest.
