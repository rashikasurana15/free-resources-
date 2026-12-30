# Rashika Surana: free resource library

## 1. Put it on GitHub
1. Unzip the download.
2. On github.com: New repository, then "uploading an existing file".
3. Drag in everything INSIDE the rashika-library folder, then Commit.
4. Check that `.pages.yml` appears in the repository. Files starting with a dot can be hidden on your computer.

## 2. Host on Vercel
1. vercel.com > Add New > Project > import the repository > Deploy (keep the defaults).
2. Copy your address (something.vercel.app) into your Instagram bio (Edit profile > Links).

Note: Vercel's free plan is for personal, non-commercial use.

## 3. Add or edit guides
1. Go to app.pagescms.org, sign in with GitHub and give it access to this repository.
2. Open Guides.
   - Replace the placeholder: open it, edit the title and description, upload the PDF, Save.
   - New guide: Add entry.
   - Hide a guide: switch off "Visible on website".
3. Vercel updates the site by itself within a few minutes. If it doesn't, check Deployments in Vercel for the error.

Keep PDFs small (compress large ones) so they open quickly on phones.
Covers are designed automatically from the title unless you upload one.
Category filters appear once there are two or more categories.

## 4. Track clicks (optional)
1. Create a Google Analytics 4 web property and copy the Measurement ID (starts with G-).
2. Vercel > Project > Settings > Environment Variables: add NEXT_PUBLIC_GA_ID with that ID, then redeploy.

Events: get_guide (with the guide title), follow_click, consultation_click. Page views are counted automatically.
To see clicks per guide, add `guide` as a custom dimension in Google Analytics.
Google Analytics uses cookies.

## Change links or text
Links: lib/site.js. Homepage text: app/page.js. Colours: app/globals.css.
