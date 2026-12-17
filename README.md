# RMC-SCSS website  (fast, installable, free)

This folder is the **website part** of RMC-SCSS. It is just screens: all your data and all the
rules (logins, wards, PINs) stay on the Google server (Apps Script + Google Sheet), exactly as now.
Your old Google link keeps working too - it is a safe fallback.

## Part A - update the Google side (once)
1. In the Apps Script editor, replace the project files with the ones from **RMC-SCSS.zip** (all of them).
2. Deploy -> Manage deployments -> pencil -> **New version** -> Deploy. (Same address as before.)
   **This release adds one new column to the Google Sheet:** in the Apps Script editor choose `setupDatabase` and press **Run** once. It only adds missing columns and never overwrites your data.
   **Optional - e-mail alerts when the app is closed:** also run `setupAlertEmailTrigger` once and accept the e-mail permission when Google asks. Each person then switches "Email alerts" on in their profile menu (it is off by default). In `Config.gs` you can put your website address in `APP_LINK` so the e-mail links to it.
3. Open your usual Google link. The header should show **(v39-2026-12-14-alerts3)**. Log in once to check.
   The website cannot work until this step is done.

## Part B - put the website on GitHub (free)
1. Create a free account at github.com (use an official RMC email if you can).
2. Click **New repository**. Name it exactly  `YOUR-USERNAME.github.io`  (for example `rmchealth.github.io`).
   Choose **Public**. Create it.
3. Click **uploading an existing file**. Drag in everything from this folder - the files AND the `icons` folder
   (index.html, app.js, style.css, config.js, sw.js, manifest.webmanifest, .nojekyll, icons). Click **Commit changes**.
4. Open **Settings -> Pages**. Under "Build and deployment" choose **Deploy from a branch**, branch **main**, folder **/ (root)**, Save.
5. After 1-2 minutes your website is at  **https://YOUR-USERNAME.github.io/**  - open it and log in with your User ID and PIN.

Never put the Google Sheet, PINs or patient data in this repository. It contains screens only.

## Part C - install it like an app (free, no store)
* **Android (Chrome):** on the login page tap **Install app on this phone** (or the menu -> Install app).
* **iPhone (Safari):** tap Share -> **Add to Home Screen**.
The app then opens full-screen with its own icon.

## Part D - a real Android file (APK), optional and free
1. Go to **pwabuilder.com**, enter your website address, and press Start.
2. Choose **Package for stores -> Android**. Give it a name and a package id (for example `in.rmc.scss`).
3. Download the package; the `.apk` file inside can be sent on WhatsApp and installed (allow "install unknown apps").
4. For the app to open without a browser address bar, PWABuilder also gives you a small `assetlinks.json` file.
   Upload it to this repository inside a folder named `.well-known` (this needs the repository to be named
   `YOUR-USERNAME.github.io`, as in Part B, and the `.nojekyll` file that is already included).

## If something does not work
* **"No internet connection, or the server cannot be reached"** although the internet is fine: open `config.js`
  and check the address equals your Google web-app address (Deploy -> Manage deployments, ending in `/exec`),
  that "Who has access" is **Anyone**, and that you did Part A step 2 (New version).
* **The first screen after a long quiet time takes a few seconds:** Google's server is waking up. Later screens are quick.
* **Changing the server address later:** edit only `config.js` on GitHub (pencil icon -> Commit). Nothing else.
* **Updating the website later:** upload the new files over the old ones. Phones pick up the new version the next time they open it.
* An edit typed straight into the Google Sheet (not through the app) can take up to 5 minutes to show in the app.
