# Page opens

The four live pages load `assets/js/page-opens.js`. They share one Abacus
counter, initialized from the legacy total (6) on 2026-12-07. The Apps Script
source in this folder is archived; it is not called by the current website.

To check the total without adding a view, use
<https://abacus.jasoncameron.dev/get/kaixinyan462-arch.github.io/site-opens-dec2026>.
Use the read endpoint for diagnostics. The hit endpoint increments even if its
response is lost. Never retry a failed increment or send it to a second service.

The admin credential is outside this repository, in the owner's macOS Keychain
under `Academic Homepage Abacus counter`. It is not needed by site visitors.
The free provider's [documentation](https://v2.jasoncameron.dev/abacus/)
describes its rate limit and key expiration after six months of inactivity.
