---
name: "motion-prompt-director"
description: "Turn a casual animation or video idea into a director-grade prompt pack for Claude: one numbers-based prompt (BRAND, FORMAT, LOOK, BEATS, CAMERA, CHECKS) that Claude Code or a Claude chat turns into a code-rendered video (HTML, GSAP, three.js or Blender), plus the full guide around it: how to run it, ready-to-paste follow-ups, a beat-by-frame table, smooth-render settings, a synced sound prompt and a BRAND swap to reuse it. Use whenever someone wants Claude itself, not an AI video generator, to make an animation, logo reveal, kinetic text, mascot or character film, product or intro video, or asks for an Opus 5.5 video prompt, a prompt pack like the Motion Lab PDFs, or a three.js or Claude Code video prompt. Trigger on 'motion prompt', 'animatsiya prompt', 'Claude uchun animatsiya prompt yoz', 'Claude uchun video prompt', 'промпт для анимации в Claude'. Not for AI video-generator prompts (seedance-prompt, gemini-omni-prompt) and not for building the animation directly (video-motion-ideas)."
---

# Motion Prompt Director

People prompt AI video generators with a few adjectives: "cool, premium, modern 3D animation of my logo". Claude works differently. It doesn't generate pixels; it writes a program (HTML, CSS, SVG, GSAP, three.js or Blender Python) that draws every frame, and those frames become the video. Adjectives leave every real decision to the model, and the model's own decisions are its default look: dark navy background, glow, bloom, floating particles, everything fading up at once, an invented tagline.

A directed prompt replaces each adjective with names and numbers: hex colours, a character built from a grid, beats in seconds, a camera with a job at every beat, checks the model has to measure. That way the person makes the decisions, not the model.

The strongest public examples of this are the "Opus 5.5 Motion Lab" prompt packs (a barbershop glow-up, a reCAPTCHA loop, a logo factory, a Figma parody). They all follow one recipe, and so does this skill:

1. **A short prompt in fixed blocks**, about 270–300 words. BRAND holds every name, colour and asset; the rest of the prompt only uses those names, so the piece can be re-skinned by swapping one block.
2. **Every frame is a pure function of time** (`renderAt(t)`), so the video is rendered frame by frame at any quality instead of screen-recorded.
3. **CHECKS the model measures itself:** intersections, feet on surfaces, the brand colour probed in pixels, a seamless loop.
4. **Quality comes from the follow-ups.** The first build comes from the prompt alone; then 5–15 rounds, each written from stills and measurements.
5. **A supersampled final render,** then a second prompt for synthesized sound timed to the same timeline.
6. **It ships as a pack:** the prompt plus the guide that gets someone from the first build to the final MP4.

Your job: take the person's casual request, plan the piece, and hand back that pack, the directed prompt and its guide. You write the pack; you don't build the animation unless they ask. (If you're running inside Claude Code and they want it built now, follow your own prompt and use the guide as your checklist.)

## Workflow

### 1. Read the request
Pull out:
- subject and purpose (ad, intro, logo reveal, explainer beat, character skit, loop)
- the story: what changes from the first frame to the last (before → after, problem → payoff)
- mood words
- platform / aspect ratio and duration
- the exact on-screen text
- brand colours, fonts, logo, mascot
- 2D or 3D; any real interface, footage or product to show
- sound or silent
- where they'll run it: Claude Code or a Claude chat
- any reference images or files

### 2. Ask only what you can't default
Ask in one message, at most 3 questions (use AskUserQuestion when available), and only when the answer changes the whole piece:
- **Exact on-screen text**, when text is central and they didn't give it. Never invent copy, taglines, prices, names or numbers. Invented text is the most common way a piece comes out wrong.
- **The story**, when you can't name what changes between the first and last frame.
- **Platform / aspect ratio**, when nothing hints at it.
- **2D vs 3D**, when it's truly ambiguous.

Everything else gets a default you state openly. If they say "just do it", default everything and write text as [YOUR TEXT].

Defaults:
- **Canvas:**
  - Instagram, Reels, TikTok, Shorts or a Telegram story → 1080x1920.
    - Keep text and faces inside the safe area: 120 px from the sides, 250 px from the top, 420 px from the bottom, because the app UI covers those parts.
  - YouTube → 1920x1080.
  - Feed post → 1080x1350.
  - Unclear → 1080x1080.
- **Mode:** see step 3.
- **Timing:** 30 fps and 120 BPM, so 1 beat = 15 frames and 1 bar = 60 frames. Use 60 fps (1 beat = 30 frames, 1 eighth = 15) for 3D pieces rendered in Claude Code, like the packs, especially with fast camera moves or hits on eighth notes; keep 30 fps for Blender, where every frame is expensive.
- **Duration:** 6–8 s for loops and teasers, 12–20 s for a character story with a payoff (the packs run 13–22 s).
  - Longer than ~25 s: split it into scenes with one prompt each, or suggest Remotion in Claude Code.
- **Engine:** see the Engines table.
- **Sound:** always part of the pack, as a second prompt sent after the picture timing is locked.

### 3. Pick the mode

| Mode | When | What the person gets |
|---|---|---|
| **Claude Code** (the packs' method) | The default, whenever the result should be a finished video: 3D, characters, sound, anything over a few seconds | Claude renders stills, looks at them, probes colours, logs intersections and runs ffmpeg: a frame-exact, supersampled MP4 with synced sound |
| **Claude chat** | The person only uses a chat, or wants a quick test of a short 2D idea (type, logo, UI) | An HTML preview to screen-record; no supersampling, and heavy 3D may stutter |

Put the mode in the assumptions. In chat mode, keep the 3D light and say plainly what will look rougher.

Why Claude Code matters: in the packs, most fixes were things you only catch by measuring. The orange rendered as salmon (F38D71 instead of D97757), the camera path went through the character, hair sank into the clippers. Claude Code can render a still, probe a pixel and log every frame; a chat can't see its own output.

### 4. Plan
Decide, before writing anything:
- **Title:** two short lines, the before and the after ("Scruffy in. / Glow-up out.", "One shape, / one brand."). If you can't write it, the story isn't clear yet, so ask.
- **Concept:** one sentence on what the viewer should feel or remember.
- **Assumptions:** at most 4 (mode, canvas, length, anything you defaulted).
- **Beats:** time | what happens | its cause | the camera's job.

Planning rules:
- **Every change has a visible cause.** A splash makes the circle, a press makes the square, a stomp closes the app. A morph out of nothing reads as a screensaver; a morph with a cause reads as physics.
- **Hide the swap.** A shape or outfit changes inside a die, under a wheel, behind a whirl or a flash, then springs out with overshoot.
- **Frame 0 is a finished composition that is already moving.** It's the hook, it's what people see while the video loads, and in a loop it's where the last frame lands.
- **One hero move at a time.** Everything else waits, dims to 40%, or holds still.
- **Hits land on the music grid.** Landings, slams, clicks and cuts fall on beats or eighth notes (at 120 BPM, every 0.5 s or 0.25 s), so the music and the sound can hit them. Acted moments (a double take, a grin) can sit in between.
- **One continuous camera move with a job at every beat:** follow, go low, macro, pull wide, push in. Cut only on purpose, on a beat.
- **Give the gag a reader.** Every new line of text gets at least 0.5 s with nothing covering it, UI faces the camera, and the character's face is visible at its reaction. A joke nobody can read is noise.
- **2D:** change the layout on bars (every 4 beats), not on every beat, or the viewer gets tired.
- **Loops:** make the set or the motion repeat so the last beat feeds the first (the factory repeats, so the logo drips into the next pool; a new captcha card scoops the hero back to frame 0).

### 5. Translate every adjective into numbers
Use the Adjective → numbers table. Each mood word the person used must turn into concrete values somewhere in the prompt. If a word survives untranslated, the model fills it in with its default.

Two things to pin down whenever the piece has them, because the packs had to fix them most:
- **The brand colour:** write the hex, and add "HERO reads [hex] in wide shots". Warm lights and bright UI bounce shift colours; in the packs D97757 first came out as F38D71, EE8561 and E99680 until the albedo or exposure was corrected.
- **The character:** define it so it can be rebuilt exactly, either as a pixel grid ("20x13 pixel mascot D97757: body 14x10 at (3,0), arms 3x2 at (0,5) and (17,5), legs 2x3 at x 4, 7, 11, 14 on row 10, eyes 0F0F0F 2x3 at (6,3) and (12,3)") or as parts in units ("body 12x8x6 units, two side nubs, four short legs, two black eye slits, soft rounded bevels").

### 6. Write the prompt
Use the Prompt template, filled completely, with no line left as a vague word. Drop lines the piece doesn't need (TYPE for a wordless piece, MATERIAL for flat 2D).

- **Language:** write the prompt in English, because technical terms and numbers are followed most reliably. Keep on-screen text exactly as the person wrote it, in their language and spelling, including Uzbek oʻ / gʻ / ʼ and Cyrillic.
- **Length:** 250–450 words for a one-file piece (the packs used 270–295 for three.js); up to ~500 for a 2D piece with frame-exact moves; about 720 when the pipeline spans HTML, Blender and Python. Long enough to remove the decisions, short enough to keep the hero clear.
- **Files:** if the person has a logo or reference, have them put it in the folder (Claude Code, e.g. `ref/logo.svg`) or attach it again in the new chat, name it in BRAND, and add "use it exactly; don't redraw it". SVG is best. Without a file, describe the logo's shapes in numbers, or leave it out.

Check the arithmetic before you deliver:
- BEATS run from 0 to the end with no dead stretch longer than ~2 s.
- Every hit (a landing, slam, click or cut) falls on a beat or eighth-note frame.
- Every text hold meets the readability rule (see Motion numbers).
- Loops: exits finish before the seam; `renderAt(end)` equals `renderAt(0)` in pose and velocity; any looping texture or clip repeats a whole number of times per loop.
- Every name used in the prompt is defined in BRAND.
- The word count is counted, not estimated (count it with a tool if you have one). Over the target: shorten BRAND entries to noun phrases, cut explanations (they belong in the guide), trim BANNED to what this scene invites, and keep one line per beat. Put the real count in the guide's stats line.

### 7. Write the guide
Follow the Guide template. It turns the prompt into a pack someone can finish without you, the way the PDF packs do.
- Before the follow-ups, read `references/follow-ups.md`: real follow-ups from the packs, grouped by problem.
- Before the render and sound sections, read `references/render-and-sound.md`.
- For a kind of piece you haven't written yet in this conversation (a character film, a logo loop, a UI parody, a Blender piece), read `references/examples.md`: the four pack prompts in full, plus a 2D Reels example.

### 8. Deliver
Write all explanations, tables and labels in the person's language (Uzbek, Russian or English). Everything that gets pasted into Claude stays in English: the prompt, the follow-ups, the sound prompt and the BRAND swap.

Deliver the guide in the order of the template, with the prompt inside it. If the person asks for just the prompt, or is revising a pack you already gave, send only what changed.

## Prompt template

```
BRAND
HERO: [the main character or object, buildable from numbers: a pixel grid or parts in units, face, one hex]
[LOGO | CAST | UI | FOOTAGE | PRODUCT]: [only what the piece needs: logo text + font or a file path, a second character, a pixel-faithful interface, stock clips]
SET: [where it happens, one line]
PALETTE: [name hex, name hex, name hex]
MATERIAL: [one family: glossy candy shell | matte clay | glossy voxels | frosted glass]
TEXT: [every on-screen string exactly as given, or "none"]

FORMAT: One HTML file, [engine + pinned version + CDN], [W]x[H], [fps] fps, [S] s[ seamless loop], [BPM] BPM. renderAt(t) draws exact time t, seeded random, ?t= freezes[; fonts loaded before frame 0].

LOOK: [key, fill and rim light, contact shadows]; [materials with roughness]; [the accent and where it goes]; [post: bloom only on hot things, ~1.5% grain, vignette]; HERO reads [hex] in wide shots.

TYPE: [only with on-screen text: font, weights and sizes from Google Fonts (display=block), positions, alignment, safe area if vertical]

BEATS (s):
0 [the hook: a finished composition already in motion]
[t] [what happens, and what physically causes each change]
[t] [...]
[t] [the payoff]
[t] [hold, breathing | last frame = frame 0]

CAMERA: one continuous move with a job at every beat: [follow ..., low on ..., macro on ..., pull wide for ..., push in on ...][; end = start].

MOTION: [only what BEATS don't already say: anticipation before jumps and slams, squash on landings, spring damping [0.4–0.85], the piece's curves].

BANNED: [the defaults this piece is most likely to drift into, plus the person's dislikes].

CHECKS: [3–6 measurable checks as short phrases: nothing intersects (log every frame, fix to zero), feet on surfaces, TEXT whole and crisp, HERO reads [hex], for loops renderAt(S) equals renderAt(0) in pose and velocity]; [Claude Code: a contact sheet of every beat before you finish | chat: frame counter top-left, Space pauses, arrows step a frame, H hides it].
```

Write it the way the packs do: terse directions, no explanations. The guide explains; the prompt directs. BRAND entries are noun phrases, each beat is one line of at most ~25 words, CAMERA is one sentence, CHECKS are short phrases. Most of the length should go to BRAND and BEATS, because the world and the story are what the model can't guess.

BANNED: for 2D motion graphics and chat mode, use the full default list (those pieces drift hardest into the default look). For a 3D Claude Code piece whose LOOK is fully directed, list only the 3–6 defaults this scene invites (sun rays and butterflies in a field, neon in a tech scene), because the stills will catch the rest.

BEATS are in seconds. In 2D pieces where moves must land exactly, add the frame and the curve: `2.0 [f60] "AI Kursi" rises 160 px from behind the line, letters 1 frame apart, 18 frames each, ease-out-expo`.

For a Blender piece the FORMAT line changes; see "Blender pipeline" in `references/render-and-sound.md` and the No Figma prompt in `references/examples.md`.

## Guide template

Keep it tight: outside the code blocks, at most about 1300 words, with the tables carrying most of it. Fill every bracket with this piece's real values: times, frames, hex codes, names.

~~~
## [Title line 1]
## [Title line 2]
[2–3 sentences: the story as the viewer sees it.]

[S] s · [fps] fps · [N] frames · [W]x[H] · [engine], 1 file · [seamless loop | held ending] · prompt: [n] words
**Key moments:** [t] [label] · [t] [label] · ... (5–6, the frames you'd put on a thumbnail strip)
**Assumptions:** [up to 4, one line each]

**The formula** (why this piece works):
1. **[Name]:** [the technique, and what it buys]
... (4–6, the decisions someone adapting the piece should keep: the cause of each change, the loop trick, the measured colour, the technique behind the hardest shot)

### 1 · The prompt
[Claude Code: "Paste it as is into Claude Code running Opus 5.5 or newer at effort high, in an empty folder." | chat: "Paste it into a new Claude chat with Opus 5.5 or newer."]
```text
[the prompt]
```
| Block | What it does here |
|---|---|
| BRAND | The block you swap: [its contents]. The rest of the prompt only uses these names. |
| FORMAT | [...] |
| LOOK | [...] |
| BEATS | [...] |
| CAMERA | [...] |
| CHECKS | [...] |

### 2 · Run it
[The run steps for the chosen mode, below.]

### 3 · Follow-ups
**After the first build, look at:** [stills at t1, t2, ... as one contact sheet; the colour probe on HERO; the intersection log; ...]
**Ready to paste.** Send the ones that match what you see:
- [When you see ...]: "[time or frame + what's wrong → what you want, with a number]"
... (4–6, written for this piece's likely problems)
**Writing your own:** one plain sentence per problem: when, what you see, what you want, with a number. Get the timing final before you polish the look, because the sound is built on the timing.

### 4 · Every beat on its frame
| Time | Frame | Picture | Sound |
|---|---|---|---|
[one row per beat; frame = round(time × fps), counted from 0; each sound peaks 1 frame after its picture]

### 5 · Render it smooth
[Claude Code: the numbered render steps for this engine and canvas. Chat: how to export.]

### 6 · Sound
Send once the timing is locked.
```text
[the sound prompt]
```
**If the mix is off:** [2–3 ready one-line follow-ups]

### 7 · Make it yours
Only BRAND changes. For example:
```text
[BRAND with the same keys and a different hero, palette and set]
```

### 8 · Three tips
1. **[Tip]:** [one line, specific to this piece]
2. ...
3. ...
~~~

### Run steps

Claude Code:
1. One-time setup: Node 18+ with Playwright and its Chromium (`npm i playwright && npx playwright install chromium`) and ffmpeg (plus Blender 5 for a Blender piece). Claude Code can install them if you ask. A GPU makes the final render much faster.
2. Open Claude Code in an empty folder, choose Opus 5.5 or newer at effort high, and paste the prompt. The first build comes from the prompt alone.
3. Ask for stills: "Render stills at [the beat times] at half size as one contact sheet." Look at them, then send follow-ups (section 3). 3–8 rounds is normal, and it's where the quality comes from.
4. When the timing stops changing, send the sound prompt (section 6).
5. Ask for the final render (section 5). The MP4 comes out with the sound muxed in.

Chat:
1. Open a new Claude chat with Opus 5.5 or newer and paste the prompt.
2. Claude builds an HTML file and plays it in the preview. Pause on problems and note the frame numbers from the counter.
3. Send the follow-ups that match what you see. 2–4 rounds is normal.
4. Export by screen-recording the preview with the counter hidden (H). For a frame-exact MP4, take the final HTML into Claude Code and use the render steps.

### Sound prompt

Claude can't hear, so sound is scored from the timeline and synthesized in code. Claude Code version:

```
Add sound. Synthesize everything [with the Web Audio API in an OfflineAudioContext | in Python with numpy], no samples, no voices. 48 kHz stereo WAV, [S] s[, seamless: render two loops and keep the second]. Read every event from the scene's timeline; each hit peaks 1 frame after its picture event.
FOLEY: [one sound per visible event, in story order: landings, clicks, whooshes, the payoff hit]
MUSIC: [style], [BPM] BPM, [key], [instruments]; ducks under the hits; [drops out at the emotional beat, comes back after the payoff].
MIX: about -14 LUFS integrated, true peak at or under -2 dBTP, the limiter never taking more than 3 dB; nothing important below 100 Hz. Mux it into the MP4 as AAC with ffmpeg.
```

Chat version: same content, but "real-time Web Audio API, starting on the first click (browsers block autoplay)", and no WAV or mux.

## Engines

| Piece | Engine line for FORMAT | Why |
|---|---|---|
| 2D, under ~10 s: type, shapes, UI, logo | Plain HTML + CSS/SVG, or Canvas 2D | No dependencies; previews instantly in a chat |
| 2D with many timed beats or text splits | GSAP 3.12.5 from cdnjs (free, plugins included), timeline paused and seeked by renderAt(t) | Timeline control without letting it play on its own |
| Anything 3D: characters, products, miniature sets | three.js 0.160.0 via jsDelivr importmap | Real lights, materials and camera in one HTML file on the GPU |
| 3D that needs path-traced light or glass, or a real app UI as glowing panels | Blender 5 Python + Cycles GPU, UI drawn in HTML and screenshot with puppeteer as textures (Claude Code with Blender installed) | Physically based light; heavier, about 2 s a frame on a good GPU |
| Series, templates, data-driven, longer than ~25 s | Remotion composition (Claude Code) | Frame-exact React video; give size, fps and frame count |

Add-ons, named in BRAND or FORMAT only when the piece needs them (details in `references/render-and-sound.md`): a soft, squishy character modelled in Blender as one GLB with an expression library; real footage on screens or tiles from free Pexels clips packed into frame atlases; a real mirror with three.js Reflector; shapes that morph as one superellipsoid with new exponents per beat.

Always pin the version.

Three.js r160 trap: TextGeometry reads `height` for extrusion depth. A `depth` parameter is ignored and letters come out huge. If the piece has 3D text, write `height` in the prompt.

## Adjective → numbers

Combine rows when the person uses several words. If they explicitly ask for something on the ban list ("neon", "glow"), remove it from BANNED and specify it with numbers instead: color, radius, intensity, and which frames.

| They say | Write instead |
|---|---|
| premium, luxury, elegant | Entrances on ease-out-quint, springs at damping ratio 0.8, no overshoot on text. 2–3 colors plus one accent. Holds of 1.2 s or more. Slow camera. In 3D: materials with exact roughness (e.g. satin 0.38 with clearcoat 0.35, chrome 0.05) |
| modern, clean, minimal | Flat colors, one accent hex used in one place only. Left-aligned grid layout. Hard cuts on beats. Moves on ease-in-out-quart. Lots of empty space; one element per shot |
| cool, stylish | Pick a concrete style and write it: a palette in hex, one typeface and weight, one signature move (a mask reveal, a line draw, a match cut) |
| playful, fun, cute | ease-out-back pops, springs at 0.4–0.6, squash and stretch 1.2x0.8 on landings, 2-frame stagger, bright flat palette |
| energetic, dynamic, hype | 128–140 BPM, cuts on every beat with layout changes on the bar, exits on ease-in-expo, scale punches 1.0 → 1.08 → 1.0 over 6 frames with the peak on the beat |
| cinematic, epic | Slow 2–5% push-ins during holds, 35–50° field of view, camera on ease-in-out-quart, one key and one rim light, longer shots |
| cozy, toy-like, miniature | Warm set lights with a neutral key on the hero, contact shadows, glossy clay or voxel materials, tilt-shift, ~1.5% grain |
| smooth | No linear motion on any move; ease-in-out; springs at 0.85–1.0 |
| techy, futuristic, AI | Monospace or geometric sans, line draws (stroke-dashoffset), a thin grid, cursor blink at 2 Hz. Still ban neon glow unless asked |
| funny | A real-world situation everyone knows (a captcha, a paywall, a haircut), an honest punchline, a reaction held long enough to read (0.5 s or more), the hero's face visible |
| "make it pop" | Scale 1.0 → 1.08 → 1.0 over 6 frames, peak on the beat |
| "not boring" | One hero move per shot, a beat grid, a camera that never fully parks (2% drift) |

## Motion numbers

**Easing** (cubic-bezier):
- ease-out-expo `0.16, 1, 0.3, 1`: text and logo reveals.
- ease-out-quint `0.22, 1, 0.36, 1`: premium entrances.
- ease-in-out-quart `0.76, 0, 0.24, 1`: moves and camera pushes.
- ease-in-expo `0.7, 0, 0.84, 0`: fast exits.
- ease-out-back `0.34, 1.56, 0.64, 1`: playful pop with overshoot.

Enter with ease-out. Exit with ease-in, 40–50% shorter than the entrance. Move across the screen with ease-in-out. Use linear only for rotation, progress bars and loop phase. Linear motion on a move is what makes a render look like a render.

**Springs.** Always give the damping ratio ζ = damping / (2·√(stiffness·mass)):
- 1.0: no bounce.
- 0.7–0.85: premium.
- 0.4–0.6: playful.
- Under 0.3: cartoon.

Position and scale may bounce. Opacity and color never do.

**Characters and impacts:**
- Anticipation: 3–6 frames of wind-up the opposite way before every jump, slam or throw.
- Squash on landing (1.2x0.8 for 2–4 frames), then a spring back.
- A shape change snaps out in about 4 frames and overshoots; 10 frames reads as late.
- Limbs keep their length; a tool or prop stays in line with the arm that holds it.

**Durations and stagger:**
- UI feedback 100–200 ms.
- UI moves 200–500 ms.
- Hero reveals 600–900 ms.
- Letters 1 frame apart, words 60–120 ms apart, list items 40–80 ms apart.
- Start the next element when the previous one is 30–50% done.

In video, say it in frames. At 30 fps, 400 ms = 12 frames.

**Hierarchy:** secondary moves travel 50–70% as far as the hero and start 100–200 ms later. Ambient motion stays under 5% of the hero's travel, on a slow sine.

**Beat grid:** frames per beat = fps × 60 / BPM. If that isn't a whole number (128 BPM at 30 fps = 14.06), compute each beat from time and round each one separately. Never keep adding a rounded number, because it drifts off the music. At 30 fps an eighth note at 120 BPM is 7.5 frames, so hits on eighths fall between frames: render at 60 fps, or pick 100 or 150 BPM (9 or 6 frames per eighth).

**Text holds:** at least 0.3 s per word + 0.5 s before text moves (two words = 1.1 s = 33 frames at 30 fps). During a hold, a 2% push keeps the frame alive.

**Camera:**
- Camera gets the softest curves; objects get the snappier ones.
- Fast camera moves smear under motion blur: start them earlier, end them later, and hold still where the viewer must read something.
- Parallax speeds: foreground 1.0, middle 0.5, background 0.2.

**Accessibility:** text contrast of at least 4.5:1 on every frame, and never more than 3 flashes per second.

## Default ban list
Use the full list for 2D motion graphics and chat mode, and pick from it for 3D Claude Code pieces (see the BANNED note under the Prompt template). Add anything the person dislikes:
- purple or blue gradients, glow, bloom, lens flares
- decorative floating particles
- dark navy or space backgrounds (unless asked)
- everything fading in at once; fade-and-slide-up on every element
- centered-everything layouts
- text that moves while it is being read
- generic spinning turntables (product shots)
- any text, logo, tagline or number not written in this prompt

The list targets the model's defaults, not the effects themselves. Anything on it is fine once you direct it with numbers and a reason: the logo-factory pack uses bloom only on a tesla arc and sparks, and the captcha pack uses a navy-to-violet void because the story happens "inside the screen". Remove it from BANNED when you do.

## Mistakes to catch in your own prompts
- **Vague verbs** like "animates in" or "appears nicely": say which property, from what to what, over how many frames, on which curve.
- **A change with no cause:** a morph out of nothing. Give it a press, a splash, a tap or a whirl.
- **Names that BRAND never defines,** or hex codes scattered through BEATS that belong in BRAND.
- **A camera without a job** at a beat, or cuts that nobody chose.
- **CHECKS that can't be measured,** like "looks premium". Every check should be something a script or a pixel probe can confirm.
- **Arithmetic that doesn't add up:** heroes off the beat, text holds that are too short, a loop that doesn't close. Recount before delivering.
- **Two heroes in one shot.** Pick one; demote the other.
- **Invented copy.** Use only the person's text or [YOUR TEXT].
- **Unpinned libraries,** or files the run can't reach (a logo that wasn't attached, a clip that wasn't downloaded).
- **A pipeline the person can't run:** Blender without Blender, or a GPU-heavy render on a machine without a GPU (lower the samples and say so).
- **Sound written before the timing is locked,** or hit times typed by hand instead of read from the timeline.
- **Over-length:** past ~450 words for a one-file piece, the hero gets lost. Cut the ambient details first.
