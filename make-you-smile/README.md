# Project: Make You Smile 🐾

A little project, made with a little extra care.

## Run it

```bash
npm install
npm run dev        # preview on your computer / phone (same Wi-Fi)
npm run build      # creates the finished site in /dist
```

## Add your real photos

Put your pictures in `public/images/` with these exact names:

- `deskbuddy-front.png`
- `deskbuddy-side.png`
- `deskbuddy-detail.png`
- `deskbuddy-in-box.png`

Portrait-ish photos (4:5), around 1200px wide, look best. Other formats (`.jpg`, `.webp`) work too:
just change the file names in `src/data/content.js` (`deskBuddy.images`) and update each photo's `alt` text.

After `npm run build`, you can also drop photos straight into `dist/images/`, with no rebuild needed.

## Change any words

All text lives in `src/data/content.js` (the apology letter is there too, word for word; `**double asterisks**` make a phrase highlighted). Edit it and save.
In the same file, `deskBuddy.specs` lists the little details, so only add things that are really true and visible in the photos.

## Put it online (so she can open it on her phone)

The `dist/` folder is a plain static site. Easiest options:

- **Netlify Drop**: go to app.netlify.com/drop and drag the `dist` folder in. You get a link in seconds.
- **Vercel / GitHub Pages / Cloudflare Pages** also work (build command `npm run build`, output `dist`).

The site has `noindex` set, so search engines won't list it. Only people with the link will find it.
You could also print the link as a small card or QR code and tuck it into the gift box.

## Structure

```
src/
  data/content.js          ← all text, photo names, specs
  components/
    WelcomeScreen.jsx      ApologyLetter.jsx     FriendshipCorner.jsx
    DeskBuddyShowcase.jsx  InteractiveCat.jsx    GiftBoxAnimation.jsx
    FinalMessage.jsx
    Cat.jsx                ← the SVG cat + all expressions
    Doodles.jsx  Reveal.jsx  Section.jsx  ProgressIndicator.jsx
```

Fonts are bundled into the site, so it doesn't need the internet for them.
Motion respects the device's "reduce motion" setting.
