// ============================================================
//  ALL THE WORDS LIVE HERE.
//  Edit any text in this file and the website updates.
// ============================================================

export const site = {
  title: 'Project: Make You Smile',
  tagline: 'A little project, made with a little extra care.',
}

// Used by the progress dots / scroll bar
export const sections = [
  { id: 'welcome', label: 'Hello' },
  { id: 'letter', label: 'A small apology' },
  { id: 'corner', label: 'Friendship corner' },
  { id: 'deskbuddy', label: 'Your desk buddy' },
  { id: 'playground', label: 'Cat playground' },
  { id: 'surprise', label: 'Tiny surprise' },
  { id: 'final', label: 'Final note' },
]

export const welcome = {
  eyebrow: 'Project: Make You Smile',
  heading: 'Hey, you!',
  lines: [
    'Someone made a tiny little project for you.',
    'Nothing complicated. Just a little surprise.',
  ],
  button: "Let's take a look →",
  footer: 'Made with care, just for you.',
}

// ----------------------------------------------------------
//  THE LETTER. Wording is exactly as written.
//  **double asterisks** = bold highlight.
// ----------------------------------------------------------
export const apology = {
  eyebrow: 'a small note',
  heading: 'Before anything else...',
  envelopeHint: 'Opening a little note…',
  greeting: 'Hey,',
  paragraphs: [
    "I don't really know where to begin, but there's something I've genuinely wanted to tell you.",
    "First of all, I'm truly sorry for my mistakes and for anything I've done that may have hurt, upset, or made you uncomfortable. I know I could have handled certain things better, and I'm not here to make excuses or justify my actions.",
    "Honestly, after so many years, when we finally met again, I never imagined things would become complicated so quickly. I was genuinely happy that we got a chance to reconnect, and it makes me sad that things turned out this way.",
    "I just want you to know that I'm not the person you might have started seeing me as. I know some of my actions may have given you that impression, and I take responsibility for that. But I'm really not someone who wants to be annoying, irritating, or make you uncomfortable. I never intended to make things difficult for you.",
    "**I don't want to lose a friendship that I was genuinely happy to have again.**",
    "I wish we could sort things out, clear the misunderstandings, and maybe go back to being comfortable around each other. I'm not expecting everything to become normal overnight, but I'd really appreciate one chance to make things better through my actions, not just words.",
    "I made this little project and gift as a small gesture from my heart. Not to impress you, not to force a smile, and definitely not to make you feel obligated to forgive me. I just wanted to do something thoughtful because your friendship matters to me.",
    "You don't have to reply immediately or make any decision right now. Take all the time you need. I genuinely respect your feelings and your space.",
    "**I just hope we don't let a few misunderstandings and mistakes become the end of a friendship that had only just found its way back.**",
    "Once again, I'm genuinely sorry.",
    "I really do hope there's a chance for one more smile, one more conversation, and a fresh start.",
    "**Take care. And I hope this little project makes you smile, even if just for a moment. :)**",
  ],
  signoff: '— One More Smile ❤️',
}

export const friendship = {
  heading: 'Some things are better with a little smile.',
  // `cat` picks the little cat's expression: happy | sleepy | curious | blinking | surprised | open
  messages: [
    { text: 'Sending a tiny smile your way.', cat: 'happy', tone: 'bg-petal' },
    { text: 'Even small things can be made with care.', cat: 'curious', tone: 'bg-butter' },
    { text: "Here's a little pocket-sized happiness.", cat: 'open', tone: 'bg-lilac' },
    { text: 'One tiny meow for a better day.', cat: 'sleepy', tone: 'bg-blush' },
  ],
}

export const deskBuddy = {
  title: 'Meet Your Little Desk Buddy',
  subtitle: 'A tiny companion, handmade with care.',
  note: 'This little one took some time, creativity, and a lot of tiny details to bring to life.',
  zoomHint: 'Tap the photo to look closer',

  // ----------------------------------------------------------
  //  PHOTOS: drop your real pictures into  public/images/
  //  using these exact file names (or change the names here).
  //  Tip: portrait-ish photos (4:5) look best, ~1200px wide.
  //  Please also edit the `alt` text to describe each photo.
  // ----------------------------------------------------------
  images: [
    { file: 'deskbuddy-front.png', label: 'Front', alt: 'Front view of the cat desk buddy' },
    { file: 'deskbuddy-side.png', label: 'Side', alt: 'Side view of the cat desk buddy' },
    { file: 'deskbuddy-detail.png', label: 'Close-up', alt: 'Close-up of the details on the cat desk buddy' },
    { file: 'deskbuddy-in-box.png', label: 'In the box', alt: 'The cat desk buddy inside its gift box' },
  ],

  // Only list things that are 100% true and visible in the photos.
  // You can add more rows later, e.g. { label: 'Material', value: '...' } or { label: 'Size', value: '...' }
  specs: [
    { label: 'What it is', value: 'Desk buddy / keychain' },
    { label: 'Theme', value: 'Cat' },
    { label: 'Made', value: 'By hand, designed just for you' },
  ],
}

export const playground = {
  eyebrow: 'say hi',
  heading: 'Meet the little cat',
  hint: 'Tap the cat to change its mood, or give its head a pat. Totally optional.',
  intro: 'Meow! Hello there!',
  general: [
    'Meow! Hello there!',
    "Just checking if you're smiling.",
    'Take it easy today.',
    'Sending positive vibes.',
    'Mission: One tiny smile.',
  ],
  byExpression: {
    sleepy: ['Zzz... oh, hi. Just resting my eyes.', 'Tiny nap in progress.'],
    curious: ["Hm? What's that over there?", 'Curious cat, reporting in.'],
    surprised: ['Oh! You startled me.', 'Whoa, hello!'],
    blinking: ['*blink blink*', 'Blinking is hard work.'],
  },
  headPats: ['Purr purr.', "That's the good spot.", 'Head pats: accepted.', 'Mission: One tiny smile.'],
}

export const surprise = {
  eyebrow: 'one more thing',
  heading: 'A tiny surprise',
  button: 'Open the tiny surprise',
  closeButton: 'Close the box again',
  reveal: {
    title: 'Surprise!',
    lines: [
      'This little project was made with genuine care.',
      'I hope it brings a small smile to your day.',
    ],
  },
}

export const finale = {
  heading: "That's all from my little project.",
  paragraphs: [
    'I just wanted to do something thoughtful for you.',
    "I'm sorry for my mistake, and I hope things get a little better with time.",
    'No pressure, no expectations.',
    'Take care, and I hope you have a lovely day.',
  ],
  signature: '— From someone who genuinely values your friendship.',
  footerTitle: 'Project: Make You Smile 🐾',
  footerNote: 'Designed and built with care.',
}
