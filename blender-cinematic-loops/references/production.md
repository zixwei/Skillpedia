# Blender production tools

The included helpers use Blender 5.2 Python and existing FFmpeg/ffprobe. The movie checker uses standard Python 3. No add-ons are required. Resolve the scripts folder relative to this skill. Commands below use PowerShell variables. Set $job to a new, approved output path and $tools to this skill's scripts folder. Set $bl and $py to existing executables.

## Working example

Use this small square gallery study to test the pipeline or learn the rig. It creates a new file in a fresh Blender process. Write a new scene for the actual brief. Do not run studio.py in an artist's current file.

```powershell
& $bl -b --factory-startup --python-exit-code 1 -P "$tools/studio.py" -- "$job/Gimbal.blend"
& $bl -b --disable-autoexec "$job/Gimbal.blend" --python-exit-code 1 -P "$tools/render_frames.py" -- --out "$job/film" --scale 50 --samples 16 --device CPU --frames '1,19,37,55,73'
& $bl -b --disable-autoexec "$job/Gimbal.blend" --python-exit-code 1 -P "$tools/render_frames.py" -- --out "$job/film" --scale 50 --samples 16 --device CPU --frames '1:73'
ffmpeg -v error -n -framerate 24 -start_number 1 -i "$job/film/f_%04d.png" -frames:v 72 -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 15 -preset medium -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart "$job/Gimbal.mp4"
& $py -B "$tools/check_movie.py" "$job/Gimbal.mp4" --fps 24 --frames 72 --size 640x640 --audio no --loop
```

Check exit codes before continuing. Choose a supported backend, such as OPTIX on a compatible NVIDIA GPU. The sample Gimbal is deliberately silent. Camera, keyframes, rings, materials and light shapes are editable. Inspect frames 1 and 73, then inspect the actual 72 → 1 transition. Exclude frame 73 from the cut.

## Reuse camera and tracking logic

Read scripts/studio.py for a complete call site. In your shot script prepend this skill's scripts path to sys.path and import motion. Loop through motion.phases(start, count). For each time t use continuous travel, periodic phase u and a separately animated target. Call motion.key_camera with an unconstrained perspective camera, world-space eye and aim, focal length in mm, optical roll in degrees, optional focus point and f-stop. Pass the returned quaternion as previous next time. It uses axial focus depth. At a vertical pole use a transported up vector or a dedicated rig. motion.ease eases to zero velocity at the stops. For a constant orbit use tau*t. motion.impact supplies a normalized damped oscillation, scale to the lens and frame rate.

For each evaluated frame get the current dependency graph. motion.anchor(scene, graph, object, local_point) returns normalized left-to-right, top-to-bottom coordinates and range in scene units, or None for a hidden point. The helper assumes opaque, rigid surfaces in a perspective view. It cannot see through transparent geometry or distinguish every render-only visibility setting. Check a sample against the actual beauty plate.

## Batch rendering

- Confirm capacity with one representative frame. Reserve space for passes, temporaries and encodes. Use a fresh output folder on a drive with space for all passes. Keep code, storage notes and credits in the project.
- Use render_frames.py with a trusted saved single-view scene. It writes display-referred 8-bit PNGs. Use a separate scene-linear EXR path for HDR grades, individual light contributions, deep masks or post DOF. Preserve alpha and depth precision there. Check missing dependencies, baked caches and frame handles first. Scripts and simulation can require a custom controlled run.
- Use a new output folder per scene, pass or quality setting. The manifest checks the scene file hash, Blender version, script hash, render overrides and an optional --tag for external cache revisions. External assets are not hashed. Use a new tag and directory if they change. Run one writer per folder. The helper resumes only matching frame hashes. Check failed ranges and preserve any suspect file separately before resuming. A pending file is incomplete until verified.
- If memory spikes, shorten batches, inspect device memory, instance repeated meshes, reduce only invisible texture detail and swap expensive distant effects for tested geometry. Verify a difficult frame again before launching the rest. Recheck the original quality target before reducing resolution.

## Movie inspection

check_movie.py is for short constant-rate clips. Fractional rates accept e.g. 24000/1001. It decodes, checks frame timestamps and supplied expectations, compares audio duration where known and measures adjacent luma differences around the wrap. A nonzero exit indicates a structural error. An outlier or identical ends calls for review. Luma statistics alone cannot establish perceptual continuity, color accuracy or an audible seam. Listen, scrub and inspect the start/end in motion where available. If the scene has a traveling camera, compare poses in subject space and include reflections and changing lights.
