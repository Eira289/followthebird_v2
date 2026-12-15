# Flight Plan V2 – Accessibility and change notes

## V2 changes included
- Clearer 360° instructions: phone swipe, optional phone motion, and desktop click-and-drag are explained.
- Existing parallel food and habitat choice buttons remain available as alternatives to interacting with the 3D scene.
- Mission progress now exposes step values to assistive technology.
- Added a skip-to-main-content link.
- Added more visible keyboard focus styling and minimum 44px button sizing as a baseline.
- Added a user-controlled forest-audio toggle; sound no longer starts automatically when the immersive scene opens.
- Added keyboard focus placement and a basic Tab focus loop for the food/habitat completion dialogs.
- Added reduced-motion CSS support.

## Important testing limitation
These changes improve the code's accessibility support but do not establish WCAG conformance or a passing accessibility audit. Before marking scorecard items as Pass, manually test:
- Keyboard-only navigation through every screen and both bird missions.
- Focus visibility and focus order, including full-screen open/close and completion dialogs.
- Contrast for all text over illustrations and overlays using a contrast checker.
- 200% text zoom and small-screen layouts in portrait and landscape.
- Touch target size and spacing on a real phone.
- Screen reader announcements and control names (for example VoiceOver and NVDA).
- Audio control behavior and whether all meaningful audio content has a non-audio equivalent.
- Motion permissions and swipe/mouse alternatives on supported devices.

## Project setup
1. Extract this ZIP.
2. Open the `flight-plan` folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.

The prototype uses Vite and A-Frame loaded from the CDN in `index.html`. Phone motion requires an HTTPS deployment and device/browser permission.

## Additional V2 controls (December 2026)
- Forest ambience now attempts to start automatically at page load. Browsers commonly block audible autoplay; when blocked, playback retries after the visitor's first pointer or keyboard interaction. A persistent bottom control lets visitors turn ambience on/off.
- Added a persistent Night mode / Light mode toggle. Night mode applies a darker visual treatment; verify contrast on every screen before treating it as a full accessibility pass.
- Added a Read aloud / Stop reading control using the browser's built-in speech synthesis. It reads the current main content in English (Canada) where supported. Voice availability depends on the visitor's browser/device.
- These features require manual testing across target browsers and devices. Do not claim autoplay or speech synthesis works in every browser.
