# Nikah Proposal — Hamza & Anamta

A responsive Islamic nikah-proposal website, built to look like the
invitation in the reference video: a sealed envelope opens (video), then
Bismillah and Assalamu Alaikum, the two names in the golden arch, a
5-second "something is coming" wait, the proposal question asked three
times (each with its own picture), a pop-up that says "I already knew it!",
then congratulations with balloons you can drag.

Works on Android and on PC (on a PC the invitation sits as a centred
phone-width card). No emojis anywhere — all decoration is real PNGs.

## Files

Everything sits in ONE folder — no subfolders, so anyone can open the
folder and see every file at once. The code refers to the pictures, the
video, the song and the fonts by their plain file names.

- `index.html` — the whole site (one page, both languages)
- `style.css` — layout, colours, animations
- `fonts.css` — self-hosted fonts (see below)
- `config.js` — **change the names and all text here**
- `main.js` — envelope, wait, questions, pop-up, No-button, music, balloons, heart tunnel
- `envelope.mp4` — envelope-opening video, 720×1280 HD, 3.0 s
- `envelope-poster.png` — the poster = the video's first frame
- `song.mp3` — the song, already trimmed so it starts at 0:37 and loops
- `arch-scene.jpg` — the golden arch scene from the video (cleaned: no
  envelope diagonal lines, no central glow, no raised text left at all,
  the arch inset so its top and sides fit in the screen, 1080×1920)
- `seal.png` — the real 3D flower wax seal from the user's video
- `floral-arch.png`, `floral-frame.png`, `flower-corner.png`, `swans.png`, `divider.png` — the decorations
- `qart-rings.png`, `qart-rose.png`, `qart-heart.png` — the three question pictures
- `balloon1.png` … `balloon6.png` — the six real balloons
- `petal1.png` … `petal6.png` — the six real rose petals
- `smiley.png` — the pop-up face, `sound-on.png`, `sound-off.png` — the music button icons
- `*.woff2` — the fonts: Great Vibes, Amiri (Arabic), Jameel Noori Nastaleeq (Urdu),
  Noto Nastaliq Urdu (Urdu fallback), Cormorant Garamond

## The video

The opening video is built from the reference video's own frames: the real
embossed envelope, full screen like the original, with the REAL 3D flower
wax seal from the user's own video — a real photographic red wax seal with
a flower embossed in the wax, glossy and three-dimensional, no letters.
The seal starts to glow, and the glow keeps building until the seal cracks
— a vertical crack of golden light splits it, the SAME seal breaking into
two halves that move apart, the glow bursting out of the crack with a
beam of light and gold dust. The closed seal and the breaking seal are the
same seal (the two halves are cut from the very same seal image, and the
reference video's own seal was painted out of the envelope first), so
nothing changes into a different thing — it is one smooth, realistic,
magical break. Then the envelope opens into golden light, and the glow
keeps increasing until the whole screen is white — and the video ends on
white. 3.0 seconds, 30 fps.
(Re-render script: `make_envelope_video10.py`, kept outside the zip.)

The video loads in the background from the moment the page opens, so it
starts at once when she taps. It never takes the tap itself, so no player
button or controls can flash over it, and the poster only fades out once
the video is really playing. The poster IS the video's first frame
(verified identical), so the image and the video are one thing. When the
video ends, the video itself is hidden that same instant — so the
browser's ended play button can never show — and the page fades the intro
off in a third of a second. It goes out of the screen fast, and the
greeting fades in.

The arch scene (the background of the greeting, the wait, the questions
and the congratulations) is the reference's own arch, cleaned: the old
raised text ("Wedding Day", the names, "Scroll down") is removed fully —
the sky where the text was is filled with clean sky, so no ghost of the
text is left — and the arch is set a little inside the picture, so its top
and both sides fit in the screen on a tall phone instead of being cut off.
It is 1080×1920, so it is sharper on a phone screen.

**Every line stays readable.** A very light colour sits under the smaller
text — the "Question 1 of 3" line, the question itself, the dua and its
translation — a soft ivory panel with a blur, so the words read clearly
even where they fall on the dark flowers, the swans or the lake. The big
gold script titles ("Assalamu Alaikum", "Hamza & Anamta", "Congratulations",
"Inshallah") carry a soft light halo around each letter instead, so they
read on the dark vines and the lake without a hard box. The question line
is also set a little lower, so it no longer sits under the vines at the
top. And the words sit ABOVE the petals and balloons: a falling petal or
balloon goes behind the text, so it can never cover a word — while the
petals and balloons can still be dragged, because the text itself takes
no taps, only the buttons do.

## The flow

1. Tap the envelope — the video plays (3 s).
2. Greeting: Bismillah, Assalamu Alaikum, the names in gold script,
   "Two Souls, One Destiny, A Lifetime written by Allah". Tap Continue.
3. Wait: "Something beautiful is coming…" with a 5-second countdown and a
   gold progress bar. It continues on its own; tap anywhere to skip.
4. Three questions, all on the same golden arch scene as the
   congratulations page, each with its own real PNG and its own styling:
   Q1 gold wedding rings inside the floral frame, Q2 a red rose on the
   arch, Q3 a golden heart inside a double gold border.
   "Qubool Hai" three times. Every time she says yes, a few real rose
   petals fall.
5. Pop-up: a smiling face with hearts for eyes, a red rose, and
   "I already knew it!". It disappears on its own after 2 seconds.
6. The 3D heart tunnel — the anniversary animation, used here as the user
   gave it, recoloured to this invitation (golden, burgundy and rose
   hearts, not a rainbow): the hearts fly towards you in a tunnel, the
   words "Two Souls · One Destiny / Hamza & Anamta" appear, the light
   grows, a flash — and then the congratulations appear. The words sit on
   a dark panel with a gold edge, and the names are a rich bright gold —
   white was lost on the bright hearts, so the colour was changed and the
   dark panel put behind them, so they read clearly. It runs on a
   canvas the size of the phone screen and stops once the flash is done,
   so it stays fast and never lags.
7. Congratulations: the dua, "Inshallah" as the last line, and the
   animations from the anniversary heart tunnel, recoloured to match this
   invitation — golden, burgundy and rose hearts floating up with a glow,
   golden sparkles, and a big golden heart beating in the middle. Real
   balloons floating up and real rose petals falling. **Drag any balloon
   or any petal** up, down or sideways with a finger — while you hold it
   its fall or rise pauses, and when you let go it carries on from where
   you left it. The petals are six different real rose petals, each a
   different shape, at different sizes and turned different ways, so they
   flutter down like real petals — small, so they never cover a word. And
   every time "Qubool Hai" is pressed, a little burst of golden hearts
   flies out of the Yes button. About ten seconds after the
   congratulations appear, a small "Start Again" button shows in the
   bottom corner: tap it and you are back at the envelope, ready to play
   the whole thing again from the start.

## Run it locally

Open `index.html` in Chrome. Best over a local server so the video plays
everywhere (for example `python3 -m http.server`, then open
http://localhost:8000). Double-clicking the file also works in most browsers.

## Change the names / wording

Edit `config.js` — the groom/bride names and every line of text (English
and Urdu) live there. The names change everywhere at once, including the
heart tunnel's words. The seal is a flower (no names on it), so changing
the names never needs a video re-render.

## Choose the language that opens first

In `config.js`, set `DEFAULT_LANG: "en"` or `DEFAULT_LANG: "ur"`. Visitors
can still switch with the EN / اردو buttons at the top of the page. Urdu
is set in **Jameel Noori Nastaleeq** (the font everyone uses for Urdu),
with Noto Nastaliq Urdu as the fallback. The Urdu type is sized so the
words always stay inside the border, in both languages. The background is
a little whiter and the text gold, so there is a clear contrast.

## The No button (important)

"No" / "جی نہیں" lives inside its own box, and Yes lives in a separate
row above that box. The box is invisible — no border, no colour — just
empty space. So No can only ever move *inside its own box*: it can never
leave the screen, never cover the Yes button, never hide under it, and
never touch any text. The box is 200 px tall, so No has plenty of room to
run. On a PC it moves when the cursor hovers over it; on Android it moves
when tapped — and it moves on the very first tap, every time. Pressing it
does nothing — only Yes continues. And every time No is pressed it gets a
little smaller, so it gets harder to catch the more she tries. This is
deliberate: the proposal can only be accepted.

## The Yes button

Yes glows and pulses (gold + burgundy) so it clearly asks to be pressed.

## The music

Paused when the page opens — tap the small round button at the top-right
to play. The song starts at its 0:37 point (the mp3 was trimmed) and
loops. To use the full untrimmed song instead, replace `song.mp3`
and set `MUSIC_START: 37` in `config.js`.

## Put it on GitHub Pages

1. Create a repository and upload everything in this folder (all the files
   are in this one folder — there are no subfolders to keep).
2. Repository Settings → Pages → Source: "Deploy from a branch", branch
   `main`, folder `/ (root)`.
3. Open the link GitHub gives you — that is the English version; the Urdu
   version is the same page with the اردو button (or set `DEFAULT_LANG`).

## Tests

`~/workspace/proposal-site-test.js` (jsdom) — **119/119 pass**: every file
sits in one folder with no subfolders, the full flow, the video clean
start (poster stays until the video is really playing, and the video is
hidden the instant it ends so no play button can show), the 5-second wait
(countdown ticks, tap skips), the three question styles (rings / rose /
heart, all on the golden arch scene), the pop-up (shows after the third
Yes, disappears on its own after 2 seconds), the 3D heart tunnel (starts
after the pop-up, the words "Hamza & Anamta" show while the hearts fly,
ends in the congratulations, in gold/rose/burgundy), the readability fixes
(a very light colour under the smaller text, a light halo on the big
script titles, the words above the petals and balloons so nothing can
cover them, the tunnel words on a dark panel in bright gold), the heart
burst on Yes (8 golden hearts) and the real rose petals falling on Yes (6
different petal PNGs, small, draggable, fluttering down), the hearts
canvas and the beating heart on the congratulations page, the fast 0.35 s
fade-off, the balloons (spawned, and a balloon follows a drag down and
resumes rising), 40 No dodges inside the invisible box (moving on the very
first press, and shrinking a little on every press), the Start Again button
(appears after about ten seconds, goes back to the envelope, the video
ready to play again), the Urdu toggle (Jameel Noori, RTL, حمزہ / انمتا),
the music toggle, the no-SVG check, and Inshallah as the last line.
