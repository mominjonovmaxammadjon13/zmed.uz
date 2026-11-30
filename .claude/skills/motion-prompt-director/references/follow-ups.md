# Follow-up playbook

How the packs got their quality: the first build came from the prompt alone. After that, each round someone looked at stills, strips, logs or measurements and wrote what they saw and what they wanted next. Below are real follow-ups from the four packs (some shortened), grouped by problem, plus a few general ones for loops and 2D. Use them as models for section 3 of the guide, and swap in this piece's times, names and numbers.

## Contents
1. How to review a build
2. How to write a follow-up
3. By problem: colour, camera, staging and readability, contact and physics, poses and acting, timing, light and look, loops, 2D motion graphics, big story changes
4. Translate a feeling before sending it

## 1. How to review a build
- **Stills at every beat** (18–24) at half size, read as one contact sheet. Cheap, and it catches most problems.
- **5-frame strips around every event:** these catch pops, late snaps and poses that tip over for a few frames.
- **Logs:** a per-frame intersection test (every solid part, every small piece, every tool, every cloth vertex), a feet-on-surface check, and the camera path tested against the geometry.
- **A colour probe:** sample the lit HERO in a wide still and compare it with the brand hex.
- **For loops:** compare `renderAt(end)` with `renderAt(0)` in pose and velocity.

In the guide, name the times worth checking for this piece and which of these checks matter.

## 2. How to write a follow-up
- **One plain sentence per problem:** when (time or frame), what you see, what you want, with a number. "Red-hot feet" or "he floats in the void" is enough to name a problem; then give the fix.
- **Say the cause when you know it:** "its Doppler divides by zero when the nozzle moves fast".
- **Re-time with explicit new times,** never "a bit later".
- **Round order:** story and big changes first, then lock the timing, then the look and polish, then the sound. Moving an event after the sound is made breaks the sync. In the captcha pack the second round changed only looks, poses and framing, so the sound was built in parallel and still hit every click.
- **Several precise fixes per message are fine; vague ones are not.** One round = one set of stills.

## 3. By problem

### Brand colour reads wrong
- "HERO's lit face measures EE8561, lighter and yellower than D97757 under the warm window light: calibrate HERO's albedo down (linear 0.84, 0.76, 0.80) so it reads D97757 in the wide shots."
- "The clay reads salmon: lit pixels measure F38D71, not D97757. Bring the exposure down about 15% and the logo spot to half."
- "The clay is still too red and too saturated (EB7A52): make the key and fill closer to white so the lit side reads D97757."
- "Clawd reads peach on the light UI (probe #E99680): body base 0.5, 0.085, 0.03 to 0.43, 0.051, 0.013." Next round: "Still #E5846C: body base 0.383, 0.041, 0.008."

Fix it with numbers, then probe again; it usually takes 2–3 rounds.

### Camera
- Through the character: "The camera passes right through HERO at 5.4 s: crane up over the head while the chair swivels."
- Too close: "The scissors macro at 6.9 s is so close the face fills the frame: pull back to 28 degrees."
- Cropped: "The barber's face is cropped off in most cut shots: frame the cut wider so the mustache reads next to HERO."
- Leaves the frame: "At 1.2 the circle leaves the top of frame: follow it up." / "In the last shot the top of the phone is cut: pull back to 1.7 m, lens 36." / "From frame 776 his hops leave the top of frame: hold the camera higher until he leaps."
- Smear: "The crane at 5.2 s and the move into the top-down shot at 7.4 s are so fast the frames smear: start the crane earlier, end it later, and hold the top-down higher and almost still for the last three snips."
- Whip: "The whip from the Fill row to the button is a 1.4 m smear and focus stays on Clawd. Pull wide for the whole kick instead (1.5 m, lens 30), focus on the frame target."
- Aimed wrong: "When the swatch hits, the camera looks at Screen 2: aim that key at the button."
- Junk in front of the lens: "Remove the big dark out-of-focus band crossing the top-right of frame (visible at 0, 19, 21 s): nothing huge and blurry in front of the lens."
- An effect pointing at the lens: "The bolt runs straight at the lens, so it reads as a ball: move the coil 1.25 to the left so the arc crosses the frame from the toroid to the diamond's tip."

### Staging and readability
- "Never park him on or over the blue header: the header text must be fully readable when it changes (each new round's 'Select all images with ...' gets a clear 0.5 s read: camera sees the full header, Clawd beside it, not covering it)."
- "Flat on the canvas the modal is unreadable: stand it up as a sign at 75 degrees facing the camera."
- "The operator hides behind the pool and then behind the jig: keep him 0.4 further back at the pool and let him watch the grinder from 1.2 to the right of the jig."
- "The arrow must never cover his face: the cursor clicks the box from the side."
- "The grey cursor never reads as a person and seems to click Build itself: cut it."
- "During the hop and the pumps the barber is a huge block in the foreground: pump from beside the chair, turned toward the camera, so both faces are in the shot."
- "The widget is too far and dark: crane down to a close shot, widget large and lit, 'I'm not a robot' fully readable."

### Contact and physics
- "Add a per-frame intersection test for every solid part, every hair cube, every tool and every cape vertex, and fix until it logs nothing: things may touch, never sink in."
- "He floats in the void above the widget: he must stand on the widget slab next to the checkbox (feet contact + soft shadow on it) for the whole beat; the feet-on-surface check must cover the widget."
- "Hair only pops off where the tool really touches it, and a just-cut clump is pushed away by the clipper, never left inside it."
- "The scissors knock the fringe off before they close: hair may only fall on a snip, from the clump nearest the closed blades."
- "A few top tufts slip between the cape collar and the head and drop inside the cape: push them out over the cape."
- "The barber is too big and reaches through HERO: make it the same size as HERO, riding a rolling gas-lift stool that its three pump clicks raise."
- "The cape covers HERO's arms and drapes over the chair without touching it; when it's yanked off it first lifts up and over the head."

### Poses and acting
- "At the lever (frames 176 to 180) he tips over and reads as lying on his side: lean him back only 7 degrees and turn him less."
- "On the tap he leans so far he looks fallen: lean 0.5 to 0.15."
- "When he squints, his eyes slide down to his feet and leave holes: scale them around their own centre with clay behind them."
- "His goggles sit on his eyes the whole film: park them on his forehead and pull them down only at the grinder."
- Make the gag visible: "Claws beat (~9.5–11 s): close shot, he looks down at his own nub (head turns to the nub, nub lifts into view, a little claw open-close wiggle), eyes widen, then an innocent face and he hides both nubs behind his back. Now 10 s is a neutral stare."
- Make the action real: "Hug 18–18.8 s: he must actually hug: both nubs wrap the arrow shaft, cheek against it, happy teary face visible in 3/4. Not just standing next to it."
- Frame 0 is the hook: "Frame 0 must be action: low close camera, Clawd mid-air coming down onto a traffic-light tile; the tile clicks in at ~0.15 s with the blue badge."
- A second version of the hero: "The webcam tile must read as a captcha photo of him (inside the tile frame, captcha grade, slightly low-res, seen from below like a webcam), not a second 3D Clawd."

### Timing and snaps
- "The star takes 10 frames to appear after the strike: it should snap out in 4 frames and overshoot."
- Re-time with explicit times: "Every tool hand-off now needs its own 0.15 s turn, so let everything after 9 s slide about 0.8 s later: spray at 9.64, cape grab 10.0, yank 10.06, ta-da 10.78, turn to the mirror 11.25 to 11.85, the double take from 11.95, the grin at 13.55, the wink at 14.35."
- "The modal vanished as he jumped to it: tie its exit to the jump down."

### Light and look
- "The white card is blown and flat: lower its exposure (e8eaef-ish whites), add a soft key from top-left, rim light on Clawd, a visible soft contact shadow under him, light card thickness with a glossy edge highlight."
- "At 7.5 the arc is a white ball, not a bolt: bloom 60% weaker, a thin halo; the bolt must read as a jagged line." Next round: "a thin white jagged core, a faint orange halo and a third of the bloom."
- "The big flat teal and pink discs look cheap: replace them with many smaller, varied, soft bokeh (screen-pixel squares and circles, cool blues and violets, depth layers, a slow drift), a subtle gradient, faint dust motes."
- "The tilted plate flashes white at 13.6: make it satin dark steel that does not mirror the room."
- "The tile light makes his feet look red-hot: keep the coloured spill but softer and footage-coloured, never orange-hot; legs read as the same D97757 body."
- "The set floats in an empty brown void: put a pegboard back wall 3 units behind the decks, softly lit by each station lamp and blurred by the focus."
- "Gentle depth of field only where it helps (the sad beat, the hug); everything else sharp. Keep text crisp at 1x."
- "The heat stripes on the plate look like UI lines: make it a soft glow along the plate edges."
- "No white specks in the dissolve at ~15 s."

### Loops
- "The loop jumps at the seam: renderAt(14) must equal renderAt(0) in pose and velocity."
- "Render frames 0 to N−1 only, and make frame N−1 flow into frame 0."
- "The set repeats once per loop, so the last station feeds the first: tile the back wall so it repeats exactly once per loop too."
- "The tile clips don't loop a whole number of times per film loop: change their length so they do."

### 2D motion graphics
- "Before changing anything: look at frames [a], [b], [c] and tell me what you see versus BEATS."
- "Frame [n]: [element] peaks late. Move its peak [k] frames earlier so it lands on the beat."
- "In f[a]–[b] everything moves at once. Keep [hero]; delay the rest by 5 frames at 60% of their travel."
- "The first build used [a default it used anyway]. Add it to BANNED and replace it with [numbers]."
- "The text at f[a] moves before it can be read. Hold it until f[b]."
- "It flickers. Make every value a pure function of t and replace Math.random with a seeded generator."

### Big story changes (early rounds only)
- "The grey Designer cursor never reads as a person and seems to click Build itself: cut it. New ending: an upgrade modal on Present with the real price; Clawd stomps its X and Figma closes; 13 s."

Change the story in the first rounds, while nothing else depends on the timing. Late in the process, a story change means redoing the polish and the sound.

## 4. Translate a feeling before sending it
- "It drags" → shorten each hold by one beat.
- "It's busy" → one hero at a time.
- "It looks like AI" → name the defaults it used, ban each one, and render again.
- "It looks cheap" → name the material and the light: roughness numbers, a key and a rim, contact shadows, and what to remove.
- "The colour is off" → probe it and give both hex codes.
- "The joke doesn't land" → is it readable? A closer shot, a longer hold (0.5 s or more), the face visible, nothing covering the text.

Sound follow-ups are in `render-and-sound.md`.
