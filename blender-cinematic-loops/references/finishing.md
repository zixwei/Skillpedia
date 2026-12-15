# Finishing a cinematic Blender short

## Animated process reveals

Lock the hero, camera, lens, shutter timing, drivers, simulation caches and random seeds across every pass. Split off a clean beauty version before experimenting. Verify matching silhouettes at three poses, especially during fast translation. Turn off blur on diagnostic layers only if the stylistic change is intended.

For a model reveal, render neutral Workbench with cavity and contact shadows. Follow with thin visible edges from the actual render geometry, depth tested against its own faces. A Cycles wireframe shader shows triangulation. Use original mesh edges when topology fidelity matters. Inspect at delivery size for crawling diagonals, blown dense patches and hidden back edges.

For a finish reveal, duplicate the shot in memory. Save one image sequence per state with its own folder. A useful order is textured matte surfaces under neutral fill, practical lights and emission, restored roughness, glazing and reflections, then the clean final with lens effects, atmosphere, grade and motion. These are illustrative scene states. For an additive technical breakdown, export Cycles contributions to linear EXR and verify recombination against the combined pass before applying the display transform once.

A simple moving blade works when both layers show the same instant. Keep each side moving. For normalized wipe time u in [0,1], set x = width × (0.57u + 0.43u²(3−2u)). Reveal the new plate left of x. Put a fine white core on x with a subtle dark falloff for separation on bright backgrounds. Use exact original frames before and after the wipe. In Undertow the core is 5 pixels at 1080 wide and the sweep takes 10–12 intervals at 24 fps. Let the change register. Sweep across reflections when the street fills the frame. Leave a clean landing after the final reveal.

## Tracking and data

Pick visible surface points via camera rays. Store stable object ID and object-local hit coordinates. Reproject on each frame using the evaluated transform and check occlusion. Use barycentric coordinates on evaluated deformed faces when topology is stable. Reject topology changes or rebind intentionally. Do not pin moving subjects to screen coordinates.

Separate hero, street, buildings and falling objects. Stagger point departures from a meaningful origin and stagger the inward collapse. During the hold, draw only short, depth-compatible edges and cap node degree. Retain edges until a slightly longer release distance to reduce flicker. Fade near frame edges and break links behind objects. Keep text upright and sparse. Calculate values from scene units, camera range, frame rate and event timing. Suppress labels on fast rolls. Check legibility over both highlights and shadow at phone size. Save overlays separately from the clean plate.

## Grade and audio

- Inspect the scene's view transform and color space. For existing display-referred plates, try a small contrast curve, wide low-opacity highlight diffusion, a tighter warm halo, then modest texture sharpening and grain. Compare the same frame before and after encoding. Check headlamp clipping, black floor detail, banding, saturation shifts, wire detail and temporal noise.
- Derive a cue sheet from the same event frames as animation. For one-based frames, cue time in seconds is (frame − 1) / fps. Separate a continuous movement bed, transients on contacts and short tails motivated by space. Let anticipation lead an impact. Use subtle pan that follows action without spinning the stereo field with the camera.
- When music is supplied, respect the exact source offset. Resample before sample-index trimming. At 48 kHz, 1:25 is sample 4,080,000. For a longer breakdown repeat synchronized effects where the action repeats and let music run across picture loops unless asked otherwise. Try brief 1–2 dB music dips around important hits. Check the encoded stereo file for balance, actual source timing, loudness and true peak. Keep a seamless audio loop separate from a continuous excerpt with a tail fade. Confirm continuity by listening across two copies.
- Preserve an approved mix with stream copy when only picture changes. When only sound changes, copy the video stream. For a local picture replacement, splice at verified random-access boundaries if practical. Match codec parameters and time bases. Compare decoded frame hashes on the untouched ranges and packet hashes for copied audio. Otherwise disclose recompression. Retain title, attribution and credits during muxing.
