# Examples

Five prompts that show the target quality: the four Opus 5.5 Motion Lab pack prompts as published, plus a 2D Reels piece in the same format. Read the one closest to the piece you're writing before you write. Copy the method, not the content. The packs star Claude's own mascot because they were made to show off Opus 5.5; the person's piece gets their own hero, brand and story.

## Contents
1. Glow-Up: character film, held ending, three.js (280 words)
2. One Shape: logo loop, three.js (270 words)
3. I'm Not a Robot: character loop with a real UI and real footage, three.js + a Blender-made GLB (295 words)
4. No Figma: UI parody, Blender + HTML + Python (720 words)
5. AI Kursi 2.0: 2D kinetic type for Reels, GSAP, chat mode
6. BRAND swaps from the packs

## 1. Glow-Up (17 s, 60 fps, held ending)
What it teaches: a before → after story; the hero defined as a pixel grid; before/after variants as separate BRAND names; a real mirror for the payoff; one continuous camera with a job at every beat; four checks that keep a sprite character believable.

```
BRAND
HERO: 20x13 pixel mascot D97757: body 14x10 at (3,0), arms 3x2 at (0,5) and (17,5), legs 2x3 at x 4, 7, 11, 14 on row 10, eyes 0F0F0F 2x3 at (6,3) and (12,3)
HAIR_BEFORE: messy chocolate 4A2C20 voxel tufts
HAIR_AFTER: neat glossy voxel quiff
OUTFIT_BEFORE: crumpled grey hoodie 9A9EA6
OUTFIT_AFTER: black leather jacket 232026
BARBER: same mascot in 6E9AC8, voxel mustache, striped apron
SHOP: retro barbershop, swivel chair, wall mirror, barber pole
PALETTE: floor F2EADB/8DBFAF checks, chair 2E8C83, wood B07A4A, chrome

One HTML file, three.js 0.160.0, 1920x1080, 60 fps, 17 s. renderAt(t) draws exact time t, seeded random.

LOOK: cozy bright miniature shop, hazy window daylight, warm lamps, neutral key on HERO. Hair, outfits and cape are separate glossy voxel layers. The mirror is a real reflection (three.js Reflector).

BEATS (s):
0 door bell; scruffy HERO shuffles in, yawns
1.3 BARBER spins the chair; HERO hops in; pump clicks
3.0 cape whipped on
4.0 clippers: tufts pop off as voxel clumps that tumble and pile up
6.0 scissors snip on the beat
7.6 comb and blow-dryer set HAIR_AFTER; spray puff
9.2 BARBER yanks the cape off like a tablecloth trick, the chair whirls: OUTFIT_AFTER, ta-da
10.6 chair turns to the mirror; double take: looks over its shoulder, back, pats its cheek, reflection copying
13.2 proud grin, pixel blush
14.1 wink, the reflection winks back, one sparkle on the quiff; BARBER thumbs-up
15 hold, breathing

CAMERA: one continuous move: follow HERO in, circle the chair low on falling hair, macro on the scissors, side angle for the whirl, slow push over its shoulder into the mirror.

CHECKS: arms keep sprite length, tools touch the hair, nothing clips, HERO reads D97757.
```

Its pack: 5 picture follow-ups (intersection log, barber size and stool, re-timing after 9 s, camera through the hero, the orange measured as EE8561) and 2 sound follow-ups (a Doppler divide-by-zero, levels).

## 2. One Shape (14 s seamless loop, 60 fps)
What it teaches: a logo film where every shape change has a physical cause; one equation for all shapes; a set that repeats so the loop closes by itself; bloom only where something is hot; a loop check in pose and velocity.

```
BRAND
LOGO: Opus 5.5, Geist Black
SHAPES: circle, square, diamond, star (one superellipsoid, new exponent per beat)
PALETTE: clay D97757, hot FF6A2B, ink 0F0F0F, steel 8A8F96, walnut 5A3E2B, studio 17120F
MATERIAL: glossy candy shell
OPERATOR: 20x13 clay voxel mascot, 6 deep: body 14x10 at (3,0), arms 3x2 at (0,5), (17,5), legs 2x3 at x 4, 7, 11, 14 row 10, ink eyes 2x3 at (6,3), (12,3)

FORMAT: one HTML file, three.js 0.160.0 via jsDelivr, 1920x1080, 60 fps, 14 s seamless loop, 120 BPM. renderAt(t) draws exact time t, seeded random, ?t= freezes.
SET: a miniature factory on walnut decks stepping down to the right, repeating each loop: the last station feeds the first. Water pool, conveyor into a hydraulic press, grinder on a sliding jig, tesla coil, stamping press with a tilting bed and gutter.
LOOK: warm studio void, soft key, cool rim, contact shadows, wet water, brushed steel; bloom only on arc and sparks; tilt-shift, 1.5% grain, vignette, dither; clay reads D97757.
BEATS (s): 0.25 a drop falls; 0.5 splash, crown, ripples; 1.0 jet throws the circle onto the belt; 3.0 OPERATOR pulls the lever, press slams: square; 5.0, 5.5 wheel grinds off the corners, sparks: diamond; 7.5 arc strikes: star, OPERATOR flinches; 10.0 stamp slams it into the LOGO; 11.0 bed tilts up, push in, hold 1.5 s, OPERATOR proud; 12.5 LOGO melts into the gutter; the next drop forms.
MOTION: one continuous camera follows the shape; anticipation before every slam, squash and spring overshoot after; every change has a cause.
CHECKS: renderAt(14) equals renderAt(0) in pose and velocity; 5 frames around every beat; nothing intersects; LOGO crisp.
```

Its pack: 6 picture follow-ups (the clay measured as F38D71, then EB7A52; the arc reading as a ball; framing; a back wall; the splash) and 6 sound follow-ups (limiter, spiky bass, a one-sample click, late peaks twice).

## 3. I'm Not a Robot (22 s seamless loop, 60 fps)
What it teaches: a situation everyone knows as the joke; a pixel-faithful real UI; real footage inside the scene; the hero meeting a picture of himself; a kind payoff; a loop that restarts the story. The soft hero came from a GLB Claude modelled in Blender beforehand; without it, Opus builds a rounded-box stand-in.

```
BRAND
HERO: soft Clawd, squishy terracotta D97757 rounded block, stub legs, side nubs, glossy ink face
RECAPTCHA UI: pixel-faithful Google reCAPTCHA v2: checkbox widget ("I'm not a robot", logo) and image challenge (blue header, 3x3 tiles, check badges, VERIFY)
FOOTAGE: real street, crab, claw-machine and robot clips (free Pexels stock), square crops, faded captcha JPEG grade
WORLD: navy-to-violet "inside the screen" void, soft pixel bokeh, dust
PALETTE: blue 1a73e8, card f9f9f9, error d93025, check green, navy, violet

One HTML file, three.js 0.160.0, 1920x1080, 60 fps, 22 s seamless loop. renderAt(t) draws exact time t; tile frame = floor(t*30).

LOOK: the card is a thin glossy slab floating in the void; live tiles glow and spill colour onto Clawd; soft key, rim light, contact shadow; text razor sharp.

BEATS (s):
0 Clawd lands on a traffic-light tile, it clicks in. Proud hops; side-eye at a pole tile, taps it anyway. VERIFY: red error, the card shakes
4 crosswalks: every pick fades into a new tile under him, faster, frenzy, dizzy
8 claws: crabs, lobsters, a claw machine. He freezes, looks at his nubs, hides them
11 robots: lone piano. The center tile is a live webcam of him. He waves, it waves. Sad, he sits small
15 checkbox: he lifts a nub, stops, honest. A human cursor glides in and clicks for him; spinner, green check. Tears of joy, he hugs the arrow
18.5 a new card scoops him: traffic lights again. "Oh no"... a grin, he jumps; last frame = frame 0

CAMERA: low macro over the grid, push-in on the error, whip-pans in the frenzy, slow dolly on the webcam, crane to the checkbox, end = start.

CHECKS: feet on the card, no intersections, tiles press only under his feet, seamless seam, crisp text.
```

Its pack: 15 follow-ups, 10 after the first preview (the hook, header readability, making the claw gag visible, the webcam as a photo, lighting, bokeh, depth of field) and 5 with the timing locked (feet glowing red-hot, standing on the widget, a real hug). The sound landed in one pass.

## 4. No Figma (13 s, 30 fps, Blender)
What it teaches: a multi-tool pipeline (HTML for the UI, Blender for the scene, Python for the sound) driven by one timeline file; every hop changes the app; a true punchline (a real price, an honest upsell); a deadpan stare held in near-silence.

```
BRAND
HERO: Clawd, the Claude Code mascot as one smooth toy: body 12x8x6 units, two side nubs, four short legs, two black eye slits, soft rounded bevels, no voxel grid, terracotta D97757
APP: a pixel-faithful Figma-style editor, light theme, UI3 layout: floating Layers panel on the left (Page 1, "Screen 1", "Screen 2", "Clawd" as a purple component instance), a floating toolbar at the bottom centre (Move, Frame, Rectangle, Pen, Text, Comment), the right panel with Design and Prototype tabs, Auto layout, Fill with a hex field, and a Present (play) button top right. Canvas F5F5F5, selection blue 0D99FF, component purple 9747FF. Real layout and labels, no logos
PAYWALL: a Figma-style modal "Upgrade to Professional": lock icon, "Unlock everything with a Full seat.", big "$20 /mo", "Full seat · billed monthly", a blue Upgrade button, Not now, and an X. Use the real current price
RESULT: the app Clawd builds: two phone frames 390x844. Screen 1: title "Hello, Clawd", two cards, an orange D97757 button "Build". Screen 2: the Claude starburst from ref/claude_logo.png, "MADE WITH CLAUDE", subtitle OPUS 5.5; the same starburst on the first card
SET: every panel is a floating slab over a dark warm studio; the UI glows like a screen

FORMAT: Blender 5 Python, Cycles GPU, 1920x1080, 30 fps, 13.0 s at 120 BPM. Build the interface in HTML and screenshot it with puppeteer into a 3840x2160 texture; draw the canvas content per frame on a 2D canvas, one PNG per frame. One timeline.py holds the layout in UI pixels and every event; the HTML, the Blender scene and the sound all read it.

BEATS (seconds):
0-1.5 Clawd is a flat component instance on the canvas inside purple selection handles with a "120 x 80" size tag; he looks around and knocks twice from inside
1.5-2.0 peels off the canvas and pops into 3D; the four selection handles snap off and fly
2.5-4.0 four hops along the bottom toolbar: Frame draws Screen 1, Rectangle pops two cards and a button, Text types "Hello, Clawd" and "Build", Frame again slides Screen 2 in
4.2-5.0 flips across to the right panel and lands on Auto layout +: everything snaps into a stack, pink 16 px gaps flash
5.5-6.0 hops to the Fill row; the hex field types D97757, an orange swatch pops up, he kicks it across the canvas onto the button: it turns orange
6.4 Prototype tab; a blue connector dot appears on the button
7.0-8.0 leaps onto the dot and rides it along the noodle to Screen 2; it snaps: "On tap -> Navigate to Screen 2"
8.75 lands on Present; instead of presenting, the PAYWALL flips up out of the canvas like a sign and the editor dims behind it; the music stops dead
9.35-9.85 Clawd looks at it, then turns to the camera with half-closed, unimpressed eyes
10.25 hops onto the top edge of the sign right above its X and stomps: the X flashes, the sign flips down, and all of Figma closes: the panels power down and fall away
10.5-11.25 Screen 1 lifts off the canvas and stands up as a 3D phone; Clawd jumps down beside it
11.75 he taps "Build", the phone slides to Screen 2; he hops back and waves at the camera

CAMERA: starts wide on the whole editor, follows every hop at Clawd height with shallow focus, pulls wide for the kick so the swatch flight and the button are in one frame, rides the noodle beside him, frames the PAYWALL face-on with Clawd beside it, a close-up on his deadpan stare, then ends on the phone and Clawd alone.

LOOK: UI as emission under glossy glass with a share of diffuse so Clawd casts shadows on it; keep the lights out of the UI reflections so nothing blows out; after Figma closes the canvas dims to a dark floor; 0.5 shutter blur, AgX; the body must read D97757.

ACTING: anticipation before every hop, squash on every landing, a deadpan half-closed stare at the camera before the X, happy eyes on every success, a wave at the end.

CHECKS: render the UI texture and a canvas contact sheet first, then 18 stills at half res around every beat before the full render; Clawd and the phone whole in frame at every beat; probe the body at D97757.
```

Its pack: 5 follow-ups (the body probed as E99680, then E5846C; the swatch kick pulled wide; a new ending with the paywall; the modal stood up as a sign). It needed Blender 5, Node with puppeteer, ffmpeg and the logo in `ref/claude_logo.png`.

## 5. AI Kursi 2.0 (8 s seamless loop, 30 fps, 2D, chat mode)
Person writes: "instagram reels uchun AI kursim reklamasiga animatsiya kerak, zamonaviy va premium boʻlsin, katta 'AI Kursi 2.0' yozuvi, pastida 'Roʻyxat ochiq'"

The text is given, the platform implies 9:16, and 2D fits, so there's nothing to ask. Mode: chat (a short 2D piece). The guide is in Uzbek; the prompt is in English with the Uzbek text exactly as written.

```
BRAND
TEXT: "AI Kursi", "2.0", "Roʻyxat ochiq"
MARK: a 3x3 grid of 14 px ink dots, 60 px apart, the center dot ACCENT
PALETTE: paper F4F1EC, ink 141413, accent D97757 (only on "2.0" and the center dot)

FORMAT: One HTML file, GSAP 3.12.5 from cdnjs, nothing else. 1080x1920 (9:16) scaled to fit the window, 30 fps, 8 s seamless loop, 120 BPM (1 beat = 15 frames). renderAt(t) draws exact time t: one paused GSAP timeline seeked to t, no CSS transitions; fonts loaded before frame 0; ?t= freezes.

LOOK: flat paper background, no texture; ink for type and dots; ACCENT only where BRAND says.

TYPE: Inter 800 for the title (150 px, tracking -2%), Inter 500 for the subline (54 px), from Google Fonts (display=block). Left-aligned at x=120; title baseline y=900. Safe area: 120 px sides, 250 px top, 420 px bottom.

BEATS (s) [frames]:
0 [f0] a finished MARK at x=120–240, y=1000–1120
0.5 [f15] the dots pulse 1.0 -> 1.3 -> 1.0 over 8 frames, 2-frame stagger, left to right
1.5 [f45] the middle row stretches into a 3 px ink line 840 px long (ease-in-out-quart, 12 frames): it becomes the title's baseline
2.0 [f60] "AI Kursi" rises 160 px out from behind the line (masked by it, no fade), letters 1 frame apart, each 18 frames on ease-out-expo; the dots dim to 40%
4.0 [f120] "2.0" drops from above the frame and lands right of the title on f135 with a spring at damping ratio 0.55, squash 1.15x0.85 on landing, settled by f150; the whole frame pushes in 2% over f120-179 (ease-in-out-quart)
6.0 [f180] "Roʻyxat ochiq" appears 1 character per frame (done f192), 90 px under the line, and holds to f225
7.5 [f225] title, "2.0" and subline exit 60 px up (ease-in-expo, 12 frames) while the line shrinks back into the middle row of dots, so frame 239 flows into frame 0

CAMERA: locked off, except the 2% push in over f120-179.

MOTION: one hero move at a time; secondary elements start 5 frames later and travel 60% as far. Entrances ease-out, exits ease-in and half as long. Opacity and color never bounce. Text holds at least 0.3 s per word + 0.5 s before moving. Animate transform and opacity only.

BANNED: purple or blue gradients, glow, bloom, lens flares, particles, dark backgrounds, fade-and-slide-up on every element, everything appearing at once, centered layout, text moving while it is read, any text not in BRAND.

CHECKS: frames 0, 15, 57, 84, 135, 192, 225 and 239 match BEATS; "Roʻyxat ochiq" renders the ʻ glyph; all text inside the safe area; frame 239 flows into frame 0. A frame counter top-left; Space pauses, left/right arrows step one frame, H hides it.
```

## 6. BRAND swaps from the packs
Each pack ends with a swap that shows the prompt is a template. Write one for section 7 of the guide the same way: same keys, a different world.

Glow-Up:
```
BRAND
HERO: your mascot as a pixel grid, its hex colors
HAIR_BEFORE: wild teal 2FA39A bedhead spikes
HAIR_AFTER: sleek voxel side part
OUTFIT_BEFORE: rumpled striped pajama top 7A93C2
OUTFIT_AFTER: tuxedo jacket 15151A, red bow tie C8323A
BARBER: a steel-grey robot B8BEC4, voxel goggles, leather apron
SHOP: retro salon, hood dryer, round mirror, plant corner
PALETTE: floor F6E9D8/E3B6B0 checks, chair D9A441, wood 9A6A44, brass
```

One Shape:
```
BRAND
LOGO: Northwind, Geist Black
SHAPES: sphere, pill, gem, spark (one superellipsoid, new exponent per beat)
PALETTE: clay 1F8A70, hot FFB000, ink 101418, steel 9AA0A6, walnut 3B2A20, studio 0F1214
MATERIAL: frosted glass
OPERATOR: your mascot as a 20x13 voxel sprite, its hex colours
```

I'm Not a Robot (also swap the round words in BEATS; the shape stays: try, fail, fail faster, a stare at himself, one kind human click):
```
BRAND
HERO: your mascot as a soft rounded block in your brand colour, glossy ink face
UI: pixel-faithful cookie banner: "We value your privacy", Accept all / Reject all / Manage, a list of 40 toggles, a tiny X
FOOTAGE: real cookie, oven and crumb clips (free Pexels stock) in the Manage tiles, square crops, faded grade
WORLD: warm cream "inside the website" void, soft pixel bokeh, crumbs
PALETTE: accept 0b57d0, banner ffffff, reject 5f6368, toggle green, cream, cocoa
```

No Figma (swap APP for any tool to "replace", PAYWALL for its real upsell, RESULT for what the hero makes):
```
BRAND
HERO: the same
APP: a Canva-style editor: a left rail (Design, Elements, Text, Uploads), a top bar with Resize and Share, one page on a grey canvas, a page strip at the bottom
PAYWALL: the app's real Pro upsell with its current price; look it up the day you render
RESULT: a square post: a photo frame, a headline, a sticker, the Claude starburst
SET: the same
```
