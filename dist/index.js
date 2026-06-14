// BENIGN stub mirroring runs.using=node20/main=dist/index.js shape of upstream mopemope/pr-ai-review-bot.
// On the MAIN branch this file does nothing harmful; it just prints a marker so we can confirm the
// workflow ran the BASE repo's code (and NOT the PR-fork's code) when no attack is staged.
console.log("BASE_REPO_DIST_INDEX_RAN_ok=true");
console.log("HEAD_REF_AT_RUNTIME=" + (process.env.GITHUB_HEAD_REF || ""));
