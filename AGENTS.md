# GTB AUTO — project workflow

This repository is the GitHub source mirror for GTB AUTO. The owner has requested that every completed website change be committed and pushed here as part of the update workflow.

- Preserve existing branding and functionality unless the owner requests changes.
- Check the latest `main` before syncing; preserve external edits and never force-push over them.
- Validate the Astro build, then synchronize all approved changed source files and assets (including intended deletions) to `main`, with a descriptive commit message. Verify the resulting GitHub commit. If syncing fails, report it rather than claiming it succeeded.
- The ChatGPT Sites project keeps its own deployment configuration; keep its private hosting manifest, secrets, credentials, environment files, runtime leads, dependency folders and generated build output out of this public mirror.
- This is an agent-managed update workflow, not a continuously running mirror. For Hostinger deployment, see README.md and configure the production URL at build time; keep secrets in the hosting environment.
