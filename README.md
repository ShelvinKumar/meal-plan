# Weekly Meal Plan

A phone app for dinner + next-day lunch for two, with a live shopping list.

- **User link** (no account needed): `https://shelvinkumar.github.io/meal-plan/`
  View the menu and tick off the shopping list. Ticks show live on every phone.
- **Admin link**: `https://shelvinkumar.github.io/meal-plan/#admin`
  Sign in once with the admin email and password. Then you can change dinners, shuffle and lock weeks. Your phone stays signed in.

Hosting is free: GitHub Pages for the app, and Firebase's free (Spark) plan for the live data.

## Setup (about 15 minutes, one time)

### 1. Create the Firebase project
1. Go to https://console.firebase.google.com and sign in with a Google account.
2. Click **Create a project**, name it `meal-plan`, and turn Google Analytics off.

### 2. Create the database
1. In the left menu: **Build > Firestore Database > Create database**.
2. Location: **australia-southeast1 (Sydney)**. Start in **production mode**.
3. Open the **Rules** tab. Delete what's there, paste everything from `firestore.rules`, and change
   `paste-admin-email-here` to your admin email in lowercase. Click **Publish**.

### 3. Create the admin login
1. **Build > Authentication > Get started**, choose **Email/Password**, switch it on, and save.
2. Open the **Users** tab, then **Add user**. Enter your email and a strong password.
3. Open **Settings > Authorized domains**, then **Add domain**: `shelvinkumar.github.io`.

### 4. Connect the app to Firebase
1. Click the gear icon, then **Project settings**. Under **Your apps**, click the web icon `</>`.
2. Name it `meal-plan` (leave Firebase Hosting unticked) and click **Register app**.
3. Copy the values from the `firebaseConfig` it shows into `config.js`, and put your admin email in `adminEmail`.

### 5. Put it on GitHub Pages
1. On https://github.com create a new **public** repository called `meal-plan`.
2. Click **Add file > Upload files**, drag in `index.html` and `config.js` (and this README if you like), then **Commit changes**.
3. Go to **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two, the app is live at `https://shelvinkumar.github.io/meal-plan/`.

### 6. Add it to your home screens
Open the link on each phone and use the browser's **Add to Home Screen** option.

## Good to know
- The values in `config.js` are not secrets. The rules in Firestore decide who can do what:
  - anyone can read the menu and tick the list
  - only the admin email can change or lock the menu.
- To change the admin password: Firebase **Authentication > Users**, then the menu on your user, then **Reset password**.
- Prices are estimates from Pak'nSave and Woolworths listings (29 Nov 2026), and specials vary.
