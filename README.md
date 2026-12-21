# Gifting Tree (Hack Club Advent Day 7)

An interactive **Color My Tree**–style web app built with HTML, CSS, JavaScript, and Firebase Realtime Database. Visitors can pick a pixel-art gift, tap anywhere on the tree to place it, and leave a public message for everyone to read.

## Screenshot

Gifting Tree preview:

<img width="2876" height="1626" alt="Screenshot 2026-12-21 201023" src="https://github.com/user-attachments/assets/eeda4552-153b-4ce4-b299-35f16f38211e" />

Link: https://aimcold.github.io/Web/

## Features
- **Live Firebase sync:** Gifts are saved in Realtime Database and appear automatically for every visitor via `child_added`.
- **Interactive placement:** Percentage-based coordinates keep gifts in the exact same spot on desktop and mobile.
- **Custom pixel art & polish:** 4 custom gift sprites (`image-rendering: pixelated`), random `-5°` to `5°` tilt, and a canvas snowfall animation.
- **Native dialogs:** Clean `<dialog>` pop-ups for writing and reading messages.

## How to Use
1. Click **leave me a gift!**.
2. Tap anywhere on the tree where you want to hang your ornament.
3. Pick a gift sprite, enter your name and message, and click **hang gift on tree :D**.
4. Tap any gift on the tree to read the message inside.
