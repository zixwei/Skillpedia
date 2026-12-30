# Layers (back to front)
1. Base color 2. Glow or moving background 3. Far items (small, blurred) 4. Hero 5. Text 6. Cursor and near items.

Depth: scale, blur, different speed (parallax), shadow. Entering "from the lens" starts near 2.3× with 9px blur; "from deep" starts near 0.35×. Code: `primitives/depth.js`.
