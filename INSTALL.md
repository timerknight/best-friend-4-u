# Install Best Friend 4 U on iPhone and Android (no app store)

Best Friend 4 U is an **installable web app (PWA)**. Once installed it gets its own home-screen icon, opens full screen like any other app, works **offline**, and updates itself whenever the phone is online. It installs the same way on iPhone and on Android phones such as a Google Pixel, with no Apple App Store or Google Play.

## Step 1: Put the folder online once (free, about 5 minutes)

Phones only install web apps from a secure `https://` address, so the folder needs a home on the web. These are plain static files. Children's names and progress never leave the phone, because they are stored on the device.

Pick one option:

| Option | How |
|---|---|
| **Netlify Drop** (easiest) | Go to `app.netlify.com/drop`, sign up for free, and drag the whole `Best_Friend_4_U` folder onto the page. You get an address like `https://something.netlify.app`. |
| **GitHub Pages** | Create a free GitHub repository and upload the folder's files. Then go to **Settings → Pages → Deploy from branch → main / root**. The address is `https://<you>.github.io/<repo>/`. |
| **Cloudflare Pages** | Go to **Workers & Pages → Create → Pages → Upload assets**, then drag in the folder. |

> If you only want it for your own family, you don't have to share the address with anyone.

## Step 2: Install on the phone

**iPhone / iPad (Safari)**
1. Open the address in **Safari**. On iOS 16.4 and later, Chrome and Edge also work.
2. Tap the **Share** button (the square with an arrow).
3. Scroll down and tap **Add to Home Screen**, then tap **Add**.

**Google Pixel / Android (Chrome)**
1. Open the address in **Chrome**.
2. Tap the **Install app** banner, or open the **⋮ menu → Install app** (on some versions it's **Add to Home screen → Install**).
3. The app appears in your app drawer and home screen like a normal app.

You can also open **Help** inside the app, which has an **Install app** button on Android.

## Good to know
- **Offline:** open the app once while online. After that, everything (guides, references, printables) works without internet.
- **Updates:** when you change the files and upload them again, phones pick up the new version the next time they open the app online, and show it on the launch after that. If you add or rename files, change `VERSION` in `sw.js` (for example `bf-v2`).
- **Data is per device and per app:** children you add in the installed app are separate from ones added in the browser tab, and they are not copied between phones.
- **Read-aloud** uses the phone's own voices. On iPhone go to **Settings → Accessibility → Spoken Content → Voices**. On Pixel go to **Settings → System → Languages → Text-to-speech**. Downloading an "Enhanced" or "Premium" voice sounds much better.
- **Printing:** use the app's Print buttons. iPhone and Android open their print or Save as PDF sheet.

## Why not a "real" app file?
- **iPhone:** Apple only allows apps outside the App Store through Xcode on a Mac (with a free Apple ID the app stops working after 7 days; a paid $99/year developer account extends this to one year), or through alternative app marketplaces in the EU. An installed web app is the only option that needs no Mac and never expires.
- **Android:** Android does allow installing an `.apk` file directly. After the app is online (Step 1), **PWABuilder** (`pwabuilder.com`) can turn the address into an Android package you can sideload. Google is phasing in developer-verification rules for sideloaded apps from 2026, so the web-app install above is the simplest and most future-proof route.
