# Build notes: 004 production build

## Live data

The data is fetched at build time and committed, not fetched at run time. `.github/workflows/refresh-data.yml` runs `scripts/build-data.sh` daily at 06:47 UTC, 30 minutes after the profile repo's own job refreshes `contributions.json`, and commits `assets/js/contrib-data.js`.

- **Why:** the locked page reads `window.CONTRIB` synchronously, so committing the data leaves its script unchanged. There is no loading state and no failure at run time. The source only changes once a day anyway.
- **The ceiling:** the numbers can be up to about 24 hours old. A failed or bad fetch fails the job and keeps the last good file.
