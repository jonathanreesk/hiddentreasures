# Hidden Treasures website: setup guide

This is the new hiddentreasuresmn.org site. It is built with **Astro**, hosted on **Vercel**, and has a built-in editor called **Keystatic**. Store staff use the editor to change hours, post events and update pages. Nobody touches code.

**How it fits together**

```
Staff edit at hiddentreasuresmn.org/keystatic
        │  (Save)
        ▼
Keystatic saves the change to the GitHub repo
        │  (new commit)
        ▼
Vercel sees the commit and rebuilds the site (about 1 minute)
        │
        ▼
The live site updates
```

Forms (pickup requests, job applications, referrals, newsletter and so on) are emailed to the store through **Formspree**.

---

## What is in the project

| Path | What it is |
|---|---|
| `content/` | **All the editable content.** Editors change these files through Keystatic. You can also edit them by hand. |
| `content/events/` | One file per news post, sale or event |
| `content/stories/` | One file per story (empty for now) |
| `content/settings.yaml` | Phone, email, address, hours, social links |
| `content/announcement.yaml` | The red bar at the top of the site |
| `content/home.yaml` etc. | Text for the homepage, Donate, Work with us and Our story pages |
| `keystatic.config.ts` | **The editor's configuration.** It defines which fields staff see and what each one is called. |
| `src/pages/` | One file per page (`/donate`, `/visit`, `/work-with-us`, `/our-story`, `/news`) |
| `src/components/` | Reusable pieces: hero slider, forms, event cards, footer and so on |
| `src/styles/global.css` | Brand colors, fonts and all styling |
| `src/components/Form.astro` | The form component. Every form posts to Formspree. |
| `public/images/` | Logos (`brand/`) and uploaded photos (`uploads/`) |
| `.env.example` | The settings you need to add in Vercel |

---

## Step 1: Run it on your computer

You need Node.js 22 or newer.

```bash
npm install
npm run dev
```

- The site runs at http://localhost:4321
- The editor runs at http://localhost:4321/keystatic. On your computer it saves straight to the files in `content/`.

---

## Step 2: Put it on GitHub

1. Create a **private** repo, for example `wesolvedigital/hidden-treasures`. Ideally put it in an org the ministry owns so it stays with them long-term.
2. Push the project:

```bash
git init
git add .
git commit -m "Hidden Treasures website"
git branch -M main
git remote add origin https://github.com/YOUR-ORG/hidden-treasures.git
git push -u origin main
```

---

## Step 3: Deploy to Vercel

1. In Vercel, click **Add New → Project** and import the GitHub repo.
2. Vercel detects **Astro** automatically. Leave the build settings as they are.
3. Forms need no environment variables (Step 5). You can add the editor values later.
4. Click **Deploy**. You get a link like `hidden-treasures.vercel.app`.

From now on, every push to `main` redeploys the site automatically.

---

## Step 4: Turn on the online editor

This step lets staff edit on the live site, so changes are saved to GitHub instead of to your computer. You only do it once.

**4a. Connect Keystatic to GitHub (on your computer)**

1. Create a file called `.env` in the project folder containing:
   ```
   PUBLIC_GITHUB_REPO=YOUR-ORG/hidden-treasures
   ```
2. Run `npm run dev` and open http://localhost:4321/keystatic.
3. Click **Log in with GitHub**. Keystatic opens a setup page that **creates a GitHub App** for you. Give it a name like "Hidden Treasures Editor" and install it on the repo.
4. When you're done, Keystatic writes four more values into your `.env`:
   ```
   KEYSTATIC_GITHUB_CLIENT_ID=...
   KEYSTATIC_GITHUB_CLIENT_SECRET=...
   KEYSTATIC_SECRET=...
   PUBLIC_KEYSTATIC_GITHUB_APP_SLUG=...
   ```

**4b. Give Vercel the same values**

1. In Vercel, go to **Project → Settings → Environment Variables** and add all five values from your `.env` (`PUBLIC_GITHUB_REPO` plus the four above).
2. In GitHub, go to **Settings → Developer settings → GitHub Apps**, open your app, and add a **Callback URL** for each address the editor will be used from:
   ```
   https://hidden-treasures.vercel.app/api/keystatic/github/oauth/callback
   https://hiddentreasuresmn.org/api/keystatic/github/oauth/callback
   ```
3. Redeploy in Vercel (**Deployments → ⋯ → Redeploy**).

The editor is now live at **/keystatic**. `/admin` also redirects there.

> Never commit `.env` to GitHub. It is already listed in `.gitignore`.

---

## Step 5: Form emails (Formspree)

Forms are sent through **Formspree**. Each submission is emailed to the store and also kept in the Formspree dashboard, so nothing is lost if an email goes astray.

1. The site is already connected to the store's Formspree form (`https://formspree.io/f/xgayoqkq`, in the "hidden treasures" project). There is nothing to add in Vercel.
2. To change who receives the emails, sign in to Formspree, open the form, and edit its email settings.
3. To point the site at a different Formspree form, add `PUBLIC_FORM_ENDPOINT` in Vercel → Environment Variables with the new form address, then redeploy.

All of the site's forms share this one Formspree form. Each email's subject says which form it came from, for example "Website: Loyalty card profile". Formspree plans have a monthly submission limit, so check the plan covers the store's volume.

Every form includes the visitor's email as **reply-to**, so staff can hit Reply. Each form also has a hidden spam trap.

**Forms on the site:** newsletter, pickup request, business or bulk donation, job application, referral, volunteer, and share your story.

---

## Step 6: Give store staff access

Each editor needs a **free GitHub account**.

1. Ask each person to create an account at github.com.
2. In the repo, go to **Settings → Collaborators** and invite them with **Write** access.
3. Send them to **hiddentreasuresmn.org/keystatic** and have them click **Log in with GitHub**.

To remove someone later, take them off the repo's collaborators list.

*If GitHub accounts are a hurdle for staff:* Keystatic also offers a hosted login service called Keystatic Cloud. Check keystatic.com for its current plans before choosing it.

---

## Step 7: Point the domain at Vercel

1. In Vercel, go to **Project → Settings → Domains** and add `hiddentreasuresmn.org` and `www.hiddentreasuresmn.org`.
2. Vercel shows the exact DNS records to create. Add them wherever the domain's DNS is managed today (probably Squarespace Domains).
3. **Leave the email records (MX, SPF, DKIM) alone**, or the store's email will stop working.
4. When the new site is live, cancel the Squarespace website plan, but keep the domain registration.

---

## Old links: where they go now

Every address from the old Squarespace site still works, so Instagram bios, printed flyers, QR codes and bookmarks won't break. Each one redirects (301) to its new home. The redirects are set in `astro.config.mjs`.

| Old address | New home |
|---|---|
| `/links` | `/links`: a new link-in-bio page. Staff edit its buttons under **Links page**. |
| `/donate` | `/donate` |
| `/work` | `/work-with-us` |
| `/volunteer` | `/work-with-us#volunteer` |
| `/pickup` | `/donate#pickup` (shows the "pickups paused" message) |
| `/sales` | `/news` |
| `/about` | `/our-story` |
| `/partners` | `/partners` (new page, editable) |
| `/search`, `/home` | `/` (home) |
| `/email` | `/#newsletter` (the newsletter signup) |
| `/loyalty` | `/loyalty`: rebuilt loyalty program page, including the "Complete your profile" form |
| `/trove` | `/news` (the space across the lot no longer has a name; its events are posts) |
| eBay store, Jericho Road, prayer request email | Buttons on `/links`, plus links in the footer and on the Shop page |

**Important:** the old loyalty "Complete your profile" form was a Squarespace form, so it stops working when Squarespace is cancelled. The new site has its own copy of that form with the same fields, emailed to the store through Formspree. Export any existing profile submissions from Squarespace (Contacts or Form Storage) before you cancel.

The existing Google Forms for job interest and volunteering are still used: the Apply and Volunteer buttons open them. To use the site's own built-in forms instead, clear those links under **Work with us page** in the editor.

## Before launch: content to fill in

These spots still have placeholder text in [brackets]. Fill them in through the editor:

- **Donate page:** pickup details for when pickups resume (pickups are switched to "paused" for now)
- **Store emails:** the old site mixes hello@hiddentreasuresmn.org, info@hiddentreasuresmn.org and hello@htmn.org. The new site uses hello@ everywhere, so confirm that's the right inbox. If htmn.org is also the store's domain, add it in Vercel so it redirects to the site, but keep the `htmn.org/loyalty` link working.
- **Store info and hours:** Instagram and Facebook links. The icons only appear once these are filled in.
- **Stories:** add 2 or 3 first-person stories. The section stays hidden until there is at least one.
- **News and events:** add the real Christmas Market flyer image if you want it (the tour video is already in)

---

## Seasonal content to keep up to date

- **Color tag sale:** under **Color tag sale**, add each week's tag color and discount. The site shows only the current week, in Minneapolis time.
- **Sales and events calendar:** the calendar on the News and events page (`/news#calendar`) builds itself from the posts under **News and events**, the color tag weeks, and Sunday closures. Add each sale, closure and event as a post and it appears on the calendar automatically. To also offer the designed Canva calendar as a download, upload it under **Monthly calendar graphic** with its month (for example 2026-12).

## Photos and videos

- **Homepage video:** under **Everyday edits → Homepage video**, tick **Show the video on the homepage**, then upload an MP4 or paste a YouTube link, and set the headline, short text, cover photo and button. Untick to hide the band.
- **Gallery** (`/gallery`): under **Photos and videos → Photo and video gallery**, add a photo, or a video with a cover photo. Videos can be a YouTube or Vimeo link (best), or a short MP4 upload under 50 MB. Tick **Show on the homepage and Shop page photo strips** on up to five photos to feature them there.
- **Page header photos:** under **Photos and videos → Page header photos**, swap the big photo at the top of Donate, Shop, Work with us, News and events, Loyalty, Partners and Gallery.
- **News and events posts:** each post has a main photo or flyer, a video link or short video upload, and a **More photos** list that shows as a gallery on the post's page.
- **Editing a photo** (crop, brighten, straighten): do it on a phone or computer first, then upload the edited copy. To replace a photo, open it in the editor, remove it, and upload the new one. Wide photos (landscape) work best everywhere.
- **Why links for long videos:** every upload is saved in the GitHub repo, and big video files make it slow and can hit GitHub's 100 MB limit. YouTube or Vimeo links have no limit and load faster for visitors.

## Quick edits for staff (one shared password)

Staff update the everyday things at **hiddentreasuresmn.org/edit** (also /admin and /staff). No accounts: everyone uses one shared password. They can change the top ribbon, add, edit or delete events, sales and closures (with a photo), set the color tag weeks, manage photos and videos, the homepage slides and video, and the hours. The ribbon, slides and video each have an end date, after which they hide by themselves; when the video is hidden, a gallery photo takes its place.

To turn it on, add two settings in Vercel (**Settings → Environment Variables**, Production and Preview), then redeploy:

- `EDIT_PASSWORD`: the staff password. At least 8 characters; a short phrase like `blue-tag-tuesday` is easy to remember and hard to guess.
- `GITHUB_TOKEN`: a GitHub token that lets the site save changes. On github.com: **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**. Repository access: **Only select repositories → hiddentreasures**. Permissions: **Contents → Read and write**. Pick the longest expiry offered and set a calendar reminder to renew it.

To let staff upload video files (not just YouTube links), connect a Vercel Blob store: in Vercel open the project, then **Storage → Create → Blob**, and connect it to this project. That adds `BLOB_READ_WRITE_TOKEN` automatically; redeploy afterwards. Videos up to 500 MB upload straight from the phone or computer.

Photo uploads on their own do not trigger a rebuild (see `vercel.json`); the site republishes once staff tap Save.

To change the password (for example when someone leaves), update `EDIT_PASSWORD` in Vercel and redeploy. Five wrong tries lock that device out for 15 minutes.

## Quick guide for staff (in the editor)

**Start here: hiddentreasuresmn.org/edit.** The first screen shows a tile for each everyday task (events, top ribbon, tag sale, photos and videos, homepage slides, homepage video, hours) with what's live right now. Bookmark it on the store computer and phones.

| I want to... | Go to |
|---|---|
| Post an event, sale or news update | **Everyday edits → Events, sales and news → +**. Fill in the title, type, date and summary. Add a photo or flyer and a YouTube or Vimeo link if you have them. Tick **Feature on the homepage** to make it the big card. |
| Show or hide the red bar at the top | **Everyday edits → Top ribbon** → tick or untick **Show the bar**, then edit the message |
| Change hours or the phone number | **Everyday edits → Store info and hours** |
| Change the homepage video | **Everyday edits → Homepage video** |
| Change the homepage slideshow | **Homepage → Slideshow**. Add, remove or reorder slides and swap the photos. |
| Add a story | **Stories → +** |

Click **Save** after each change. The live site updates in about a minute.

Old events take care of themselves, so there's no need to delete them:

- Anything running today shows a green **Happening now** (or **Today**) flag, and tomorrow's events show **Tomorrow**.
- For two days after an event ends it shows **Ended yesterday** or **Just ended**, then it disappears from the homepage, the Shop page and the News page (visitors can still tap **Show past events** on the News page).
- The calendar keeps every day, past and future.
- General news posts stay up for two weeks. Closures behave like events.
- Lists show the soonest events first.

---

## Design notes

- **Colors:** Brick Red `#a33749` is the main action color. The others are Campfire Orange `#c45d3b`, Wave Blue `#a6ccdd`, Windsor Toffee `#cdb68c`, Dark Brown Gray `#231f1b` and Dark Gray `#3e3534`. All are set in `src/styles/global.css`.
- **Fonts:** Young Serif for headings stands in for ITC Bookman Std Bold, which needs a paid web license. If the ministry buys one, add the font files and change `--serif` in `global.css`. Courier Prime and Open Sans are used as the brand guide specifies.
- **Motion:** slideshow fades, scroll-in reveals and hover lifts. All of it switches off for visitors who have "reduce motion" turned on.

---

## Team resources page (/employee)

A staff-only page with forms, policies and printables, moved from the old Squarespace employee page.

- **Password:** the same one as the old Squarespace page. It is kept in the repo in `config/team-password.json`, scrambled (hashed), so nobody needs Vercel access to change it. To change it, run `npm run team-password -- "new password"`, then commit and push. Vercel redeploys in about a minute. Changing it logs every device out. Staff stay logged in for 30 days per device.
- **Keep the repo private.** The documents and the hashed password are in the repo, so anyone who can see the repo can see them.
- **Editing:** in the editor under **Staff only > Team resources**. Each item is either a link (Google Form, Sheet and so on) or an uploaded PDF.
- **Documents** are saved in `staff-files/` and served from `/employee/files/...` to logged-in staff only. They are not public.
- **This week's tag color** at the top of the page comes from the tag sale weeks in Quick edits.
- The original Squarespace page is recorded in `archive/squarespace-employee/`.
