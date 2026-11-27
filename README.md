# Balance Game: Showdown — setup

## 1. Firebase (free plan is enough)
1. Go to https://console.firebase.google.com → **Add project** (turn Analytics off).
2. **Build → Realtime Database → Create database** → pick a region → **Start in locked mode**.
3. Open the **Rules** tab, paste the contents of `database.rules.json`, click **Publish**.
4. **Project settings (gear) → General → Your apps → Web app (</>)** → register → copy the config values.
5. Copy `.env.example` to `.env` and fill in the 5 values (databaseURL is shown on the Realtime Database page).

## 2. Run locally
```
npm install
npm run dev
```
Open the link on two phones (or two browser windows) to test.

## 3. Deploy on Vercel
1. Upload this folder to a GitHub repo.
2. vercel.com → **Add New Project** → import the repo (Framework: Vite is auto-detected).
3. Under **Environment Variables**, add the same 5 `VITE_FIREBASE_*` values.
4. Deploy. Share the live link; invite links look like `https://yourapp.vercel.app/?r=K7M2`.
(Netlify works the same: build command `npm run build`, publish directory `dist`.)

## Database layout
`rooms/{CODE}` holds: `phase`, `players{p1,p2}` (browser IDs), `names`, `aid`, `secrets{p1,p2}`, `lives`, `turn`, `endsAt`, `log[]`, `sd` (showdown guess), `winner`.

## Important limitation
Every move runs as a Firebase transaction in the players' browsers. Secret codes and showdown guesses are hidden in the UI, but they sit in the room's database node, so a technical player could read them in dev tools. Fine for friends. For competitive play, move `act()` from `gameLogic.ts` into a Cloud Function and store secrets under a path only the server can read.
