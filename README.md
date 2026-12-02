# StandByMode

**Live App:** [https://5hreyz.github.io/StandByMode/](https://5hreyz.github.io/StandByMode/)

A lightweight, ad-free, 100% offline **iOS StandBy-style desk clock** engineered specifically to run smoothly in fullscreen on older devices (tested on iPhone 6 Plus / iOS 12 Safari) as well as any modern phone, tablet, or desktop browser.

---

## Included Styles (5 Clock Faces)

1. **Float:** Oversized rounded numerals in layered electric blues with glowing overlapping intersections.
2. **Analog + Monthly Calendar:** Vector dial with 60 tick marks, smooth sweeping orange second hand, and a live monthly calendar highlighting today's date.
3. **Date & Week + Cardinal Analog:** Bold day display, current Sunday–Saturday week strip, and minimalist `12 / 3 / 6 / 9` analog clock with magenta accents.
4. **Animated Wave Digital:** Three layered, smoothly drifting translucent aurora waves behind a centered digital clock and bottom date.
5. **Liquid Glass Photo Slideshow:** 3D aqua-cyan liquid-gel clock and date rendered directly over custom background images from `images/`, automatically crossfading every **30 minutes**.

---

## Controls & Gestures

| Action | Touch (Phone / Tablet) | Keyboard / Mouse (Desktop) |
| :--- | :--- | :--- |
| **Switch Styles (1–5)** | Swipe **Left / Right** | `←` / `→` Arrow Keys |
| **Toggle Red Night Mode** | **Tap** anywhere | **Click** anywhere |
| **Skip Photo (Style 5)** | Swipe **Up / Down** | `↑` / `↓` Arrow Keys |

Your selected style, Red Night Mode state, and current photo index are saved locally in `localStorage`.

---

## How to Put StandBy on Your Screen

### iPhone / iPad (Fullscreen + 100% Offline)

1. **Prevent Screen Auto-Lock:**
   - Open **Settings > Display & Brightness > Auto-Lock** and set it to **Never**.
2. **Load & Cache Once:**
   - Make sure Wi-Fi is connected, open **Safari**, and go to:
     `https://5hreyz.github.io/StandByMode/`
   - Wait a couple of seconds for the background Service Worker (`sw.js`) to cache the page and background photos locally.
3. **Add to Home Screen (Removes Browser Bars):**
   - Tap the **Share** icon (square with upward arrow).
   - Scroll down and tap **Add to Home Screen** > **Add**.
4. **Run Offline:**
   - Open the **StandBy** icon from your Home Screen and place your device horizontally on a charging stand.
   - You can now turn on **Airplane Mode** or disconnect Wi-Fi—the clock and Style 5 photos will continue working 100% offline using your device's internal clock.

### Optional: Auto-Launch When Plugging In Charger (Jailbroken iOS 12)

If your older iPhone is jailbroken (e.g., checkra1n + Sileo) and has **Activator** installed:

1. Open **Activator > Anywhere**.
2. Tap **Connected** (under **Power**):
   - Tap **Build** (top right) > **Open URL**.
   - Set Title to `StandBy` and URL to `https://5hreyz.github.io/StandByMode/`.
   - Save and select the newly created **Open StandBy** action.
3. Tap **Disconnected** (under **Power**) and select **Lock Screen**.

Now docking your phone automatically wakes into StandBy mode, and unplugging puts it to sleep.

### Android & Desktop Browsers

- **Android (Chrome):** Visit `https://5hreyz.github.io/StandByMode/`, tap the **`⋮`** menu > **Add to Home screen** (or **Install app**), and launch from your Home Screen.
- **Desktop (Mac / Windows / Linux):** Open the link in your browser and press `Ctrl + Cmd + F` (Mac) or `F11` (Windows/Linux) for fullscreen.

---

## Customizing Style 5 Background Photos (Self-Hosting / Forking)

If you fork or clone this repository to use your own wallpapers in Style 5:

1. Add your `.jpg`, `.jpeg`, `.png`, `.webp`, or `.gif` images into the `images/` folder.
2. Run the helper script from the repository root to update `images/manifest.json` and bump the offline cache version in `sw.js`:
   ```bash
   ./update-photos.sh
   ```
3. Commit and push your changes:
   ```bash
   git add .
   git commit -m "Update Style 5 background images"
   git push
   ```
4. Enable **GitHub Pages** under **Settings > Pages** (`main` branch, `/` root), then refresh your hosted page once on Wi-Fi so the updated Service Worker caches the new images.
