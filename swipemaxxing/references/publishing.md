# Posting

## By hand (always works)

1. Open instagram.com, then **Create** and **Post**.
2. Drag in everything from `output/cards/`. The names keep the order.
3. Click the crop icon and choose **4:5**. Instagram may start on a square crop and cut the headline.
4. Next, no filter, Next. Paste `caption.md`. Share.

## With a browser tool (experimental)

For agents that can control the user's own signed-in browser. Instagram has no public support for this. The page changes often, and automated activity can lead to limits on an account. Say so once, and fall back to the manual steps whenever something does not match. Never type a password, and never work around a login check or CAPTCHA.

1. Confirm the signed-in account matches `handle` in the profile. If it does not, stop and ask.
2. Start the helper in the background and keep its loader URL:

   ```bash
   python3 "$SKILL_DIR/scripts/serve_cards.py" carousels/<slug>/output/cards
   ```

3. On instagram.com, add a listener and a button. Replace `LOADER_URL`:

   ```js
   window.addEventListener('message', e => {
     if (e.origin === new URL('LOADER_URL').origin && e.data.carouselFiles) window.__cards = e.data.carouselFiles;
   });
   const b = Object.assign(document.createElement('div'), { id: 'load-cards', textContent: 'Load cards' });
   b.style.cssText = 'position:fixed;left:0;top:0;width:400px;height:200px;z-index:2147483647;background:#fff;color:#000;font:700 32px sans-serif;display:grid;place-items:center';
   b.onclick = () => window.open('LOADER_URL', '_blank');
   document.body.append(b);
   ```

4. Click that button with a real click, not `element.click()`, or the browser blocks the pop-up. If it is blocked anyway, ask the user to allow pop-ups for instagram.com.
5. Check `window.__cards.map(f => [f.name, f.size])` against the folder, then remove the button. Navigating away clears the files.
6. Open **Create**, **Post**, and hand the files to the picker. Video needs both events:

   ```js
   const input = [...document.querySelectorAll('input[type=file]')].pop();
   const dt = new DataTransfer();
   window.__cards.forEach(f => dt.items.add(f));
   input.files = dt.files;
   for (const type of ['input', 'change']) input.dispatchEvent(new Event(type, { bubbles: true }));
   ```

   Allow 10 to 20 seconds for video.
7. Choose **4:5** and take a screenshot. The whole headline must be visible.
8. Type the caption, then click outside the field so that it is saved.
9. Show the user the account, number of slides, crop and caption. **Wait for a clear yes, then click Share.**
10. Open the published post. Check that the caption is there and the cover is not cut off, then give the user the link and stop the helper.

If the picker ignores the files, try one JPG first. If that works, the clips are the problem: check that each MP4 is under 1 MB. This limit comes from testing, not from Instagram's documentation.
