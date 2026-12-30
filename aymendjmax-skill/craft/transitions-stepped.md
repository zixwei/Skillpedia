# Stepped shape transition (stripes and triangles)
1. Sharp slanted shapes burst into frame in 2-4 frames.
2. The text or scene swaps **underneath** while covered.
3. They thin slowly (expoOut) into needles.
4. Hard color inversion while the shapes keep **the same direction**.
5. They stay behind the text as the new scene's background, then leave.

The stepped feel comes from the fast jump, the slow crawl and the hard inversion, not from dropping frames. Once or twice per video. Code: `stripes()` in `primitives/transitions.js`.
