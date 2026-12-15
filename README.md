# Flight Plan — Red-headed Woodpecker

An interactive, responsive bird-conservation experience built with Vite and A-Frame.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Open the terminal and run `npm install`.
4. Run `npm run dev` and open the local URL shown in the terminal.

## Interaction and accessibility

- The food scene supports desktop mouse selection through the A-Frame cursor.
- Every food also has a clearly labelled HTML button, so the activity can be completed with touch, keyboard, or assistive technology without relying on 3D targeting.
- Activity feedback is announced through live regions; progress exposes its current value.
- Interactive controls have visible keyboard focus, labelled controls, and selected states.
- Layouts adapt to narrow screens and respect safe-area insets and reduced-motion preferences.

The 3D scene is an enhancement; the labelled HTML controls provide an alternative interaction path.


## Phone and immersive-view testing

- The food and habitat activities now show the woodland in a framed preview on desktop and mobile.
- Select **Open woodland full screen** / **Open habitat full screen** to expand the 360° scene with minimal controls.
- Drag with a mouse or swipe on a phone to look around. Food collection buttons remain available as an accessible alternative.
- The **Enable phone motion** control requests iOS motion permission when the browser supports it.
- Motion sensors and WebXR require a secure HTTPS origin. A local `http://192.168...` address is not secure for these browser features.
- This prototype provides an immersive 360° woodland view. It does not yet implement camera-based augmented reality (AR), and immersive VR headset mode depends on a compatible browser/device. iPhone Safari does not currently provide the same WebXR headset support as compatible Android/VR browsers.

For phone testing over HTTPS, use a trusted HTTPS deployment or a secure development tunnel. Keep your computer and phone on the same network when using a local tunnel.


## Important: restored 360° panorama and iPhone motion

This build starts from the last known working full-screen woodland version and preserves the original equirectangular forest panorama (`public/assets/forest-360.png`) in both the food and habitat A-Frame scenes.

For iPhone Safari phone-orientation viewing:
1. Serve the site from an HTTPS URL (not `http://192.168...`).
2. Open the page directly in Safari.
3. Enter the woodland full screen and tap **Turn on phone movement**.
4. Allow the iOS motion/orientation permission prompt.
5. If no readings arrive, check iPhone Settings > Safari > Motion & Orientation Access, reload the HTTPS page, and retry.

The permission handler waits for the A-Frame scene to finish initializing, marks the device-orientation permission as granted, then emits A-Frame's documented `deviceorientationpermissiongranted` event. The app also reports whether actual orientation readings arrive. Swipe-to-look remains available.

This is a 360° panorama / phone-orientation experience, not camera-overlay AR. Sensor support depends on iOS/Safari permissions and secure hosting.


Meet-the-bird screen: added a cropped watercolor Red-headed Woodpecker illustration overlapping the top edge of the information card, with responsive sizing for iPhone and desktop.

Meet-the-bird card art: lowered the watercolor woodpecker illustration so it aligns more closely with the title area.

Meet-the-bird illustration: moved substantially lower (near the title line) with explicit CSS priority for desktop and mobile.


## Mobile-first responsive update

This update is based on the latest uploaded project ZIP and retains the existing custom CSS values before adding final mobile overrides. Phone layouts are prioritised: the welcome page uses a single-column layout and fluid type; the woodpecker stamp has a consistent responsive position with space reserved above the Meet title; Meet and Protect pages can scroll on shorter screens; food and tree controls have larger touch targets; expanded scene controls respect safe areas; and narrow-phone breakpoints are included. Desktop styling remains in place.

### Woodland ambience
The immersive food and habitat scenes play a quiet looping forest-bird ambience after the visitor opens the 360° view. Playback starts from that button tap to comply with mobile-browser audio rules, pauses when the visitor exits the immersive view, and is set to a low volume (14%). The sound is sourced from SFXMint's **Morning Forest Birds 55**, released under CC0 1.0: https://sfxmint.com/sounds/ambience-forest-55. The audio is streamed from the source URL, so an internet connection is required for sound.


## Chimney Swift mission

The bird-selection screen now includes the Chimney Swift as a second available mission.
Its introduction uses the supplied `Chimney Swift Welcome Sky` artwork. The food and
habitat 360-degree activities use the supplied `Watercolor Forest Clearing with Cottage
Chimney` panorama and the separate transparent PNG choices.

Chimney Swift food choices:
- Correct: moth, flying insect, winged ant, fly
- Decoys: berries, earthworm

Chimney Swift habitat choices:
- Correct: open brick chimney
- Decoys: dead hollow tree, healthy leafy tree, birdhouse

The Chimney Swift mission reuses the existing Flight Plan interaction pattern: glowing
yellow markers, phone-motion controls, forest ambience, completion popups, protection
choices, and ending screen. The Red-headed Woodpecker mission remains available as before.
