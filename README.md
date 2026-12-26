# RenalDose ICU

Quick renal dose adjustment of antimicrobials for adult ICU patients: CrCl (Cockcroft-Gault with actual, ideal or adjusted weight), intermittent hemodialysis, CRRT and peritoneal dialysis.

**Developed by Dr. Ismail Hasan.**

- `docs/index.html` – the app (web version and the screen inside the Android app).
- `docs/drugs.js` – the dose table. Every row names its source: FDA labels, open guidelines (IDSA, ASHP/IDSA vancomycin 2020, international polymyxin consensus 2019) and open-access CRRT papers. Nothing is copied from Lexicomp, Micromedex, UpToDate, Sanford or the Renal Drug Handbook.
- `app/` – Android wrapper (WebView around `docs/`).

## Status
The dose table is a **draft pending clinical pharmacist review**. Set `TABLE_REVIEWED = true` in `docs/drugs.js` only after sign-off.

## Releases
- Push to `beta` → test APK (GitHub pre-release). The app never offers it as an update; only someone given its link gets it.
- Actions → *Approve test version for the team* → the tested APK becomes the release for everyone, and `main` (web version) is updated.
