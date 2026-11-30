# Render and sound

Use this for sections 5 (Render it smooth) and 6 (Sound) of the guide, and when a piece needs a special technique.

## Contents
1. three.js or canvas: render it smooth (default)
2. Vertical, square and feed formats
3. Blender pipeline
4. Special techniques
5. Sound
6. Mux and check

## 1. three.js or canvas: render it smooth
Write these steps into the guide with the piece's own numbers:
1. Open the file with `?t=` so it stops playing and draws only the time you ask for.
2. Capture every frame at 2x ([2W]x[2H]) in headless Chrome with the GPU on (Playwright or puppeteer).
3. Inside each frame, average samples in float, in linear light. Each sample takes a time inside a 0.45-frame shutter, a point on the lens and a sub-pixel offset, so motion blur, depth of field and anti-aliasing all come from one pass. Use 12 samples by default and 16 where things move fast. 2D pieces need 8 on fast moves, or none.
4. Tone map, Lanczos-downsample to [W]x[H] in linear light, and add about 1.5% grain plus dither, which stops banding in gradients and shadows.
5. Pipe raw frames into ffmpeg in lossless, resumable chunks. Encode H.264 High, [fps] fps, CRF 14 (or about 25 Mbps), yuv420p, bt709, then mux the WAV as AAC (see 6).

Before the full render, check 20 or so stills: a 17 s piece at 60 fps is 1020 frames. Without a GPU it still works: drop to 4–8 samples at 1x and expect it to take longer.

## 2. Vertical, square and feed formats
- **Reels, TikTok, Shorts (1080x1920):** capture at 2160x3840. Keep text and faces inside x 120–960 and y 250–1500, because the app UI covers the rest.
- **In 3D:** three.js field of view is vertical, so in 9:16 the width is the tight side. Pull the camera back or widen the field of view (50–60°) so the hero and its props stay in frame, and frame the hero in the middle third.
- **Feed (1080x1350) and square (1080x1080):** same recipe.
- **One piece, several formats:** compose for the tallest, keep everything important inside a central box that survives the crop, and render each format separately.

## 3. Blender pipeline
Use it when the piece needs path-traced light, glass, or a real app UI as glowing panels in 3D. It needs Claude Code with Blender 5, Node with puppeteer or Playwright, and ffmpeg. This is the No Figma pack's method.

- **One timeline file** (`timeline.py`) holds the layout in UI pixels and every event; the HTML, the Blender scene and the sound all read it. "Pixels are the API": one function turns UI pixels into metres for Blender.
- **Build the UI in HTML.** Screenshot it with puppeteer at 3840x2160 into textures, and draw the changing canvas content per frame on a 2D canvas, one PNG per frame. Keep the canvas and the floating panels as separate textures, so panels can fall away and the canvas can dim to a floor.
- **FORMAT line:** "Blender 5 Python, Cycles GPU, [W]x[H], 30 fps, [S] s at [BPM] BPM. Build the interface in HTML and screenshot it with puppeteer into a 3840x2160 texture; draw the canvas content per frame on a 2D canvas, one PNG per frame. One timeline.py holds the layout in UI pixels and every event; the HTML, the Blender scene and the sound all read it."
- **LOOK:** UI as emission under glossy glass with a share of diffuse, so the hero casts shadows on it; keep the lights out of the UI reflections so nothing blows out; 0.5 shutter motion blur; AgX view transform.
- **Steps:**
  1. Build the UI (`python build_ui.py`, then `node render_ui.js`).
  2. Build the .blend: `blender -b --factory-startup -P scene.py`.
  3. Render 18 stills at 50% and 40 samples, and read them as one contact sheet.
  4. Render the full piece with `-P gpu.py` on every call, because the OptiX or CUDA device is a user preference and isn't saved in the .blend. Move old frames away first: Blender skips frames that already exist.
  5. Encode H.264 High, CRF 17, add a soft vignette, mux the WAV as AAC 320k, `+faststart`.
- **Frames are counted from 1 in Blender:** frame = time × fps + 1.
- **Cost:** about 1.8 s a frame on an RTX 4070 Ti SUPER, so 390 frames take about 12 minutes. That's why Blender pieces run at 30 fps.

## 4. Special techniques
Name these in BRAND or FORMAT only when the piece needs them.

- **An exactly reproducible character:** give a pixel grid ("20x13 pixel mascot D97757: body 14x10 at (3,0), arms 3x2 at (0,5) and (17,5), legs 2x3 at x 4, 7, 11, 14 on row 10, eyes 0F0F0F 2x3 at (6,3) and (12,3)") and extrude it as voxels ("6 deep"). Hair, outfits and props go on separate glossy voxel layers. Arms keep their sprite length; tools stay in line with the arm.
- **A soft, squishy character:** have Claude model it in Blender first as one GLB with an expression library (faces, eye shapes, pose presets such as a hug), then inline the GLB into the HTML. The captcha pack used 17 faces and 57 expression keys. Without the GLB, the model builds a rounded-box stand-in.
- **Real footage on screens or tiles:**
  1. Download free clips from Pexels and pick a 3.6 s window in each.
  2. ffmpeg: fps=30, crop a square, scale to 384 px, a light grade (e.g. saturation 0.80, contrast 0.88, slight blur, noise), save each frame as a JPEG at about quality 58.
  3. Pack 90 frames into one 10x9 atlas; cross-fade the 15 frames that follow them into the first 15, so the clip loops.
  4. The shader reads frame = floor(t × rate) mod 90. Choose the rate so a whole number of clip loops fits the film loop: the captcha pack plays 630 tile frames per 22 s loop, exactly 7 loops of 90.
- **A screen in the scene that shows the hero** (a webcam tile, a phone): a live render target from a small camera, mirrored, low-res and graded like the screen it's on. Then "he waves, it waves" is true by construction.
- **A real mirror:** three.js Reflector, rendered on every sample, so a wink in the mirror is right by construction.
- **A pixel-faithful real UI** (a captcha, a cookie banner, an editor): draw it in vector on a canvas in the real font at the real pixel sizes, then map it onto a thin glossy slab; text razor sharp at 1x. Real details make the joke read in one second. Use real current prices and labels; look them up.
- **Shape morphs:** one superellipsoid with a corner cut; new exponents per beat give circle, square, diamond and star. Each change happens inside a die, under a wheel or in a flash, then springs out with overshoot.
- **Falling bits (hair, crumbs, debris):** a deterministic, seeded rigid-body sim. Pieces pop only where the posed tool really touches them, bounce, and pile up. Nothing is left inside a tool.
- **Cloth (capes, flags):** a hull computed from the body and what it drapes over, so it never cuts through; the whip-on and the yank are shaped keyframes.
- **A set that loops:** offset a copy of the set by one loop so the last station feeds the first. Tile any back wall so it repeats exactly once per loop.

## 5. Sound
The sound prompt is the last code block of the guide. The rules behind it:

- **Synthesized only, no samples, no voices or words.** In Claude Code, use the Web Audio API in an OfflineAudioContext (renders a WAV) or Python with numpy (plus scipy or pedalboard for effects). In a chat, use real-time Web Audio that starts on the first click, because browsers block autoplay.
- **Read every event from the picture's timeline** rather than typing times by hand, so a re-timed beat moves its sound too. The packs used 14 to 92 events.
- **Each hit peaks about 17 ms after its picture event** (1 frame at 60 fps), so it reads as caused by it. At 30 fps keep it within one frame. "Peak" means the loudest point, not the start: a low sine crests a quarter period after its attack, so pull such voices earlier.
- **Music follows the story.** Give style, BPM (the same as the picture), key and instruments. It ducks under the hero sounds (about 6 dB), enters or lifts on the transformation, stops dead for the stare or the punchline (silence makes the gag), and resolves on the payoff. Examples from the packs: a swingy barbershop groove that drops out for the hush before the mirror; a pizzicato groove that speeds up through the frenzy and stops dead on the stare, then a lone piano; synth-pop with a record-stop at the paywall.
- **Loops:** render two loops and keep the second, or wrap the bed and the music in a circular buffer, so the seam doesn't click.
- **Mix:** about -14 LUFS integrated, true peak at or under -2 dBTP, a limiter that never takes more than 3 dB, and nothing important below 100 Hz (phone speakers can't play it). One master gain after the limiter makes any re-level a single number. Measure loudness on the final MP4, not only on the WAV.

### Ready-to-paste sound follow-ups
Pick 2–3 for the guide and fill in the piece's names:
- **The limiter works too hard:** "The limiter takes up to [n] dB off the [hit]: the hits tower over a quiet bed. Bring every [thud and crack] about [x] dB down and raise the music and the bed [y] dB, so the limiter never takes more than 3 dB."
- **Spiky music:** "The limiter bites on every bar downbeat: the plucks and the bass are too spiky. Give the bass a long soft decay at half the level and put a quiet sustained pad under the whole loop."
- **Late peaks:** "Plotted against the frames, [the hits] peak [n] ms late: put each voice's loudest point on its frame." Then, if needed: "On a 4 ms RMS envelope [these hits] still peak late by [n] ms: pull exactly those voices earlier; leave the rest."
- **Clicks:** "There is a one-sample click at [t] s: find single-sample spikes and remove them." / "The [whirr] has a stuck tick that piles up into a click train at every turn: fire one tick per turn of its phase instead."
- **Dropouts:** "The audio goes silent from [event] on: its Doppler divides by zero when [the source] moves fast. Clamp the radial speed and keep the bend between -20 and +25 percent."
- **Levels:** "The [snips] are 3 dB hotter than the rest: bring them down 3 dB, then normalize to -14 LUFS with a lookahead limiter at -3.0 dBTP that never takes more than 3 dB."
- **One knob at a time:** "The [piano] is too quiet in the [sad beat]." / "The [sting] is too loud." / "The [frenzy] music gets too fast." One plain sentence moves one knob.

## 6. Mux and check
- Mux: `ffmpeg -i video.mp4 -i sound.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart final.mp4`
- Check loudness and peak on the result: `ffmpeg -i final.mp4 -af ebur128=peak=true -f null -` should show about -14 LUFS and a true peak at or under -2 dBTP.
