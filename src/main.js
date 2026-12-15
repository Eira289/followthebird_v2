import "./style.css";

const app = document.querySelector("#app");

let ASSETS = {
  panorama: "/assets/forest-360.png",
  meet: "/assets/woodpecker-meet.png",
  conservation: "/assets/conservation-clearing.png",
  ending: "/assets/woodpeckers-ending.png"
};

let foodItems = [
  // Natural image proportions, separated across the clearing for easier spotting.
  { id: "ant", name: "Ant", file: "/assets/food/ant.png", correct: true, position: "-7.0 0.38 -8.3", width: "2.75", height: "1.82", halo: "1.12" },
  { id: "beetle", name: "Beetle", file: "/assets/food/beetle.png", correct: true, position: "-1.9 0.52 -10.1", width: "2.35", height: "2.25", halo: "1.12" },
  { id: "caterpillar", name: "Caterpillar", file: "/assets/food/caterpillar.png", correct: true, position: "2.55 0.32 -7.6", width: "2.55", height: "1.33", halo: "0.96" },
  { id: "grasshopper", name: "Grasshopper", file: "/assets/food/grasshopper.png", correct: true, position: "7.4 0.58 -10.5", width: "2.80", height: "2.24", halo: "1.15" },
  { id: "dragonfly", name: "Dragonfly", file: "/assets/food/dragonfly_decoy.png", correct: false, position: "-3.55 4.05 -11.2", width: "1.55", height: "1.18", halo: "0.68" },
  { id: "mosquito", name: "Mosquito", file: "/assets/food/mosquito_decoy.png", correct: false, position: "4.05 4.15 -8.7", width: "1.45", height: "1.18", halo: "0.66" }
];

let treeItems = [
  { id: "dead", name: "Standing dead tree with a cavity", file: "/assets/trees/01_correct_dead_tree_with_cavity.png", correct: true, position: "-6.2 2.0 -10.2", width: "4.2", height: "6.0", halo: "1.95" },
  { id: "leafy", name: "Healthy leafy tree", file: "/assets/trees/02_healthy_leafy_tree.png", correct: false, position: "2.2 2.0 -8.0", width: "3.8", height: "4.6", halo: "1.65" },
  { id: "sapling", name: "Young sapling", file: "/assets/trees/03_young_sapling.png", correct: false, position: "9.0 1.6 -8.5", width: "4.6", height: "6.2", halo: "2.05" }
]; 

const RED_ASSETS = { ...ASSETS };
const RED_FOOD_ITEMS = foodItems;
const RED_TREE_ITEMS = treeItems;
const SWIFT_ASSETS = {
  panorama: "/assets/chimney/forest-cottage-360.png",
  meet: "/assets/chimney/chimney-swift-welcome-sky.png",
  conservation: "/assets/chimney/forest-cottage-360.png",
  ending: "/assets/chimney/chimney-swift-welcome-sky.png"
};
const SWIFT_FOOD_ITEMS = [
  { id: "moth", name: "Moth", correct: true, file: "/assets/chimney/food/moth-correct.png", position: "-6.4 2.0 -9.5", width: "2.8", height: "2.2", halo: "1.15" },
  { id: "flying-insect", name: "Flying insect", correct: true, file: "/assets/chimney/food/flying-insect-correct.png", position: "-2.0 1.6 -9.8", width: "2.6", height: "2.2", halo: "1.1" },
  { id: "winged-ant", name: "Winged ant", correct: true, file: "/assets/chimney/food/winged-ant-correct.png", position: "2.5 1.8 -8.8", width: "2.5", height: "2.1", halo: "1.1" },
  { id: "fly", name: "Fly", correct: true, file: "/assets/chimney/food/fly-correct.png", position: "6.4 2.0 -9.5", width: "2.2", height: "2.0", halo: "1.0" },
  { id: "berries", name: "Berries", correct: false, file: "/assets/chimney/food/berries-decoy.png", position: "-4.1 4.0 -10.5", width: "1.8", height: "1.6", halo: "0.72" },
  { id: "earthworm", name: "Earthworm", correct: false, file: "/assets/chimney/food/earthworm-decoy.png", position: "4.0 0.38 -8.2", width: "1.9", height: "1.2", halo: "0.72" }
];
const SWIFT_TREE_ITEMS = [
  { id: "chimney", name: "Open brick chimney", correct: true, file: "/assets/chimney/habitat/chimney-correct.png", position: "-7.2 1.9 -10.5", width: "4.2", height: "5.2", halo: "1.85" },
  { id: "dead-tree", name: "Dead hollow tree", correct: false, file: "/assets/chimney/habitat/dead-hollow-tree.png", position: "-1.8 2.0 -8.0", width: "3.8", height: "5.0", halo: "1.7" },
  { id: "healthy-tree", name: "Healthy leafy tree", correct: false, file: "/assets/chimney/habitat/healthy-leafy-tree.png", position: "4.1 2.0 -10.8", width: "4.1", height: "4.9", halo: "1.75" },
  { id: "birdhouse", name: "Birdhouse", correct: false, file: "/assets/chimney/habitat/birdhouse.png", position: "9.0 1.6 -7.8", width: "3.0", height: "3.6", halo: "1.4" }
];

function setBird(kind) {
  activeBird = kind;
  document.body.classList.toggle("swift-mission", kind === "swift");
  if (kind === "swift") {
    ASSETS = SWIFT_ASSETS;
    foodItems = SWIFT_FOOD_ITEMS;
    treeItems = SWIFT_TREE_ITEMS;
  } else {
    ASSETS = RED_ASSETS;
    foodItems = RED_FOOD_ITEMS;
    treeItems = RED_TREE_ITEMS;
  }
  collected = new Set();
  habitatAnswered = false;
  protectionChoices = new Set();
  foodFeedback = "";
  habitatFeedback = "";
  protectionFeedback = "";
}

let screen = "welcome";
let activeBird = "red";
let collected = new Set();
let habitatAnswered = false;
let protectionChoices = new Set();
let foodFeedback = "";
let habitatFeedback = "";
let protectionFeedback = "";
let immersiveOpen = false;
let motionMessage = "";
let forestAudio = null;
let audioEnabled = true;
let audioAutoplayUnlocked = false;
let currentTheme = "light";
let speechUtterance = null;

function startForestAudio() {
  if (!forestAudio) {
    forestAudio = new Audio("https://sfxmint.com/dl/ambience-forest-55.mp3");
    forestAudio.loop = true;
    forestAudio.preload = "none";
    forestAudio.volume = 0.14;
  }
  if (!audioEnabled) return;
  const playAttempt = forestAudio.play();
  if (playAttempt && typeof playAttempt.then === "function") {
    playAttempt.then(() => { audioAutoplayUnlocked = true; updateGlobalControls(); })
      .catch(() => { /* Browsers may block audible autoplay until the first user gesture. */ });
  }
}

function stopForestAudio() {
  if (forestAudio) forestAudio.pause();
}

function updateGlobalControls() {
  const audioButton = document.querySelector("#global-audio-toggle");
  if (audioButton) {
    const playing = !!forestAudio && !forestAudio.paused;
    audioButton.setAttribute("aria-pressed", String(playing));
    audioButton.innerHTML = `<span aria-hidden="true">${playing ? "🔊" : "🔇"}</span><span>${playing ? "Sound on" : "Sound off"}</span>`;
  }
  const themeButton = document.querySelector("#theme-toggle");
  if (themeButton) {
    themeButton.setAttribute("aria-pressed", String(currentTheme === "dark"));
    themeButton.innerHTML = `<span aria-hidden="true">${currentTheme === "dark" ? "☀️" : "🌙"}</span><span>${currentTheme === "dark" ? "Light mode" : "Night mode"}</span>`;
  }
}

function addGlobalAccessibilityControls() {
  let controls = document.querySelector("#global-accessibility-controls");
  if (!controls) {
    controls = document.createElement("div");
    controls.id = "global-accessibility-controls";
    controls.className = "global-accessibility-controls";
    controls.setAttribute("aria-label", "Accessibility and display controls");
    controls.innerHTML = `
      <button id="global-audio-toggle" type="button" aria-label="Toggle forest ambience" aria-pressed="false"><span aria-hidden="true">🔊</span><span>Sound on</span></button>
      <button id="read-aloud-toggle" type="button" aria-label="Read this page aloud"><span aria-hidden="true">🗣️</span><span>Read aloud</span></button>
      <button id="theme-toggle" type="button" aria-label="Switch colour theme" aria-pressed="false"><span aria-hidden="true">🌙</span><span>Night mode</span></button>`;
    document.body.appendChild(controls);
    controls.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.id === "global-audio-toggle") {
        audioEnabled = !audioEnabled;
        if (audioEnabled) startForestAudio(); else stopForestAudio();
        updateGlobalControls();
      } else if (button.id === "theme-toggle") {
        currentTheme = currentTheme === "dark" ? "light" : "dark";
        document.body.classList.toggle("theme-dark", currentTheme === "dark");
        updateGlobalControls();
      } else if (button.id === "read-aloud-toggle") {
        if (!("speechSynthesis" in window)) {
          button.setAttribute("aria-label", "Text to speech is not supported in this browser");
          return;
        }
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.cancel();
          button.querySelector("span:last-child").textContent = "Read aloud";
          button.setAttribute("aria-pressed", "false");
        } else {
          const main = app.querySelector("main") || app;
          const clone = main.cloneNode(true);
          clone.querySelectorAll("button, nav, header, .global-accessibility-controls, .forest-world, a-scene").forEach(el => el.remove());
          const text = (clone.innerText || clone.textContent || "").replace(/\s+/g, " ").trim();
          if (!text) return;
          speechUtterance = new SpeechSynthesisUtterance(text);
          speechUtterance.lang = "en-CA";
          speechUtterance.rate = 0.95;
          speechUtterance.onend = speechUtterance.onerror = () => {
            button.querySelector("span:last-child").textContent = "Read aloud";
            button.setAttribute("aria-pressed", "false");
          };
          window.speechSynthesis.cancel();
          window.speechSynthesis.speak(speechUtterance);
          button.querySelector("span:last-child").textContent = "Stop reading";
          button.setAttribute("aria-pressed", "true");
        }
      }
    });
  }
  updateGlobalControls();
}

function header(step, label, back = true) {
  return `
    <header class="topbar">
      ${back ? `<button class="round-back" data-action="back" aria-label="Go back">←</button>` : `<span class="brand-mark">✳</span>`}
      <div class="top-progress" role="group" aria-label="Mission progress">
        <div class="progress-meta"><span>${activeBird === "swift" ? "CHIMNEY SWIFT" : "RED-HEADED WOODPECKER"}</span><strong>Step ${step} of 4</strong></div>
        <div class="progress-track" role="progressbar" aria-label="Mission progress" aria-valuemin="1" aria-valuemax="4" aria-valuenow="${step}"><span style="width:${step * 25}%"></span></div>
      </div>
      <span class="topbar-label">${label}</span>
    </header>`;
}

function welcome() {
  return `
    <main id="main-content" class="welcome page" tabindex="-1">
      <nav class="nav"><div class="logo">FLIGHT PLAN</div><span class="nav-note">A NATURE EXPLORATION</span></nav>
      <section class="welcome-grid">
        <div class="welcome-copy">
          <span class="eyebrow">DISCOVER · EXPLORE · PROTECT</span>
          <h1>Every bird<br>has a <em>story.</em></h1>
          <p>Step into the world of Ontario's birds. Explore their habitats, discover what they need to survive, and learn how you can help protect them.</p>
          <button class="primary" data-action="begin">Start your flight plan <span>→</span></button>
          <small class="microcopy">An interactive nature experience</small>
        </div>
        <div class="welcome-art-wrap">
          <div class="welcome-visual">
            <img src="/assets/welcome-woodland-swift.png" alt="Watercolour woodland scene with a Red-headed Woodpecker and a Chimney Swift flying above a hollow log">
          </div>
          <div class="visual-note"><span>YOUR JOURNEY STARTS HERE</span><strong>Meet your next feathered friend.</strong></div>
        </div>
      </section>
      <footer class="footer"><span>FLIGHT PLAN © 2026</span><span>MADE FOR NATURE EXPLORERS</span></footer>
    </main>`;
}

function birdSelection() {
  return `
    <main id="main-content" class="page selection" tabindex="-1">
      <div class="center-heading"><span class="eyebrow">CHOOSE YOUR ADVENTURE</span><h1>Who will you<br>fly with today?</h1><p>Every bird has a different story. Choose one to begin your journey.</p></div>
      <div class="bird-cards">
        <article class="bird-card">
          <div class="bird-card-image"><img src="/assets/woodpecker-meet.png" alt="Red-headed Woodpecker"></div>
          <div class="bird-card-body"><span class="status available">AVAILABLE NOW</span><h2>Red-headed<br>Woodpecker</h2><p>Explore the woodland home of this striking bird.</p><button class="primary full" data-action="choose-red">Choose this bird <span>→</span></button></div>
        </article>
        <article class="bird-card">
          <div class="bird-card-image"><img src="/assets/chimney/chimney-swift-welcome-sky.png" alt="Watercolour Chimney Swift flying above a brick chimney"></div>
          <div class="bird-card-body"><span class="status available">AVAILABLE NOW</span><h2>Chimney Swift</h2><p>Discover the fast-flying bird that nests in tall chimneys.</p><button class="primary full" data-action="choose-swift">Choose this bird <span>→</span></button></div>
        </article>
      </div>
      <button class="text-back" data-action="back-welcome">← Back to welcome</button>
    </main>`;
}

function meetBird() {
  if (activeBird === "swift") return swiftMeetBird();
  return `
    <main id="main-content" class="page meet meet-immersive" tabindex="-1">
      ${header(1, "MEET YOUR BIRD")}
      <div class="meet-backdrop"><img src="${ASSETS.meet}" alt="Watercolour woodland illustration featuring the Red-headed Woodpecker"></div>
      <section class="meet-overlay">
        <span class="eyebrow">YOUR FEATHERED COMPANION</span>
        <div class="meet-title-row">
          <h1>Meet the<br><em>Red-headed Woodpecker.</em></h1>
          <img class="meet-bird-stamp" src="/assets/woodpecker-head-card.png" alt="Watercolour illustration of a Red-headed Woodpecker perched on a tree trunk">
        </div>
        <p>The Red-headed Woodpecker is easy to recognize by its bright red head and bold black-and-white body. It uses its strong beak to find food and make nesting cavities in trees.</p>
        <div class="meet-quick-facts">
          <div><b>WHAT DOES IT EAT?</b><span>It feeds on insects such as ants, beetles, caterpillars, and grasshoppers. It may also eat nuts, seeds, and fruit. In this mission, look for the four insects.</span></div>
          <div><b>WHERE DOES IT LIVE?</b><span>It prefers open woodlands, forest edges, and areas with scattered mature trees. It needs trees for shelter, feeding, and nesting.</span></div>
          <div><b>WHY ARE OLD TREES IMPORTANT?</b><span>Standing dead or decaying trees can have cavities where woodpeckers build nests and raise their young. Keeping suitable cavity trees helps provide nesting places.</span></div>
        </div>
        <button class="primary" data-action="start-food">Let's explore! <span>→</span></button>
      </section>
    </main>`;
}

function swiftMeetBird() {
  return `
    <main id="main-content" class="page meet meet-immersive swift-meet" tabindex="-1">
      ${header(1, "MEET YOUR BIRD")}
      <div class="meet-backdrop"><img src="${ASSETS.meet}" alt="Watercolour Chimney Swift flying above a brick chimney"></div>
      <section class="meet-overlay">
        <span class="eyebrow">YOUR FEATHERED COMPANION</span>
        <div class="meet-title-row">
          <h1>Meet the<br><em>Chimney Swift.</em></h1>
          <img class="meet-bird-stamp" src="${ASSETS.meet}" alt="Watercolour illustration of a Chimney Swift">
        </div>
        <p>The Chimney Swift is a small, fast-flying bird with long, curved wings. It spends much of its time in the air, catching insects as it flies.</p>
        <div class="meet-quick-facts">
          <div><b>WHAT DOES IT EAT?</b><span>It catches flying insects such as moths, flies, and other small insects. In this mission, look for moths, flying insects, winged ants, and flies.</span></div>
          <div><b>WHERE DOES IT LIVE?</b><span>Chimney Swifts are often seen over towns, cities, and open areas where they can find flying insects. They use tall chimneys and other vertical spaces for nesting and roosting.</span></div>
          <div><b>WHY ARE CHIMNEYS IMPORTANT?</b><span>Open, suitable chimneys can provide nesting and roosting places. Keeping these spaces accessible and protected helps support the birds.</span></div>
        </div>
        <button class="primary" data-action="start-food">Let's explore! <span>→</span></button>
      </section>
    </main>`;
}

function forestMarkup() {
  const objects = foodItems.map((item, index) => {
    const [x, y, z] = item.position.split(" ").map(Number);
    const haloRadius = item.halo || "0.68";
    return `
      <a-entity class="food-marker" position="${item.position}" look-at="[camera]">
        <a-circle class="food-halo" position="0 0 -0.08" radius="${haloRadius}"
          material="shader: flat; color: #f6d66f; opacity: 0.24; transparent: true; side: double"
          animation__glow="property: material.opacity; from: 0.16; to: 0.38; dur: 1150; dir: alternate; loop: true; easing: easeInOutSine">
        </a-circle>
        <a-ring class="food-target-ring" position="0 0 -0.045" radius-inner="${Number(haloRadius) * 0.88}" radius-outer="${Number(haloRadius) * 0.98}"
          material="shader: flat; color: #f0c34e; opacity: 0.95; transparent: true; side: double"
          animation__ring="property: scale; from: 0.94 0.94 0.94; to: 1.08 1.08 1.08; dur: 1250; dir: alternate; loop: true; easing: easeInOutSine">
        </a-ring>
        <a-image class="food-object clickable" data-food="${item.id}" data-correct="${item.correct}"
          src="${item.file}" position="0 0 0.02" width="${item.width}" height="${item.height}"
          scale="1 1 1" animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: ${620 + index * 90}; delay: ${index * 110}; easing: easeOutBack"
          material="transparent: true; alphaTest: 0.05; side: double">
        </a-image>
      </a-entity>`;
  }).join("");

  return `
    <div class="forest-world">
      <a-scene id="food-scene" embedded aria-label="Interactive 360-degree woodland. Use the food choice buttons in the activity panel as an alternative." aria-hidden="true" vr-mode-ui="enabled: false" device-orientation-permission-ui="enabled: false" loading-screen="enabled: false"
        renderer="colorManagement: true; antialias: true"
>
        <a-assets>
          <img id="forestPanorama" src="${ASSETS.panorama}">
        </a-assets>
        <a-sky src="#forestPanorama" rotation="0 -90 0"></a-sky>
        ${objects}
        <a-entity camera look-controls="enabled: true; magicWindowTrackingEnabled: true; touchEnabled: true; mouseEnabled: true" wasd-controls-enabled="false" position="0 1.6 0"></a-entity>
        <!-- Mouse/touch ray is separate from the camera so desktop clicks can target food. -->
        <a-entity cursor="rayOrigin: mouse; fuse: false"
          raycaster="objects: .food-object; far: 20; interval: 0"></a-entity>
      </a-scene>
    </div>`;
}

function immersiveControls(sceneLabel) {
  return `
    <div class="scene-preview-actions">
      <button class="primary scene-open-button" type="button" data-action="expand-world">Open ${sceneLabel} full screen <span>↗</span></button>
      <p class="scene-device-note">Open the 360° view, then tap <strong>Enable phone motion</strong> and allow access to look around by moving your phone. On a phone, swipe with one finger; on a computer, click and drag or use the keyboard-accessible choices below. Phone motion is optional and requires HTTPS.</p>
    </div>
    <div class="immersive-toolbar" aria-label="Immersive view controls">
      <button class="scene-exit-button" type="button" data-action="collapse-world">← Back to activity</button>
      <button class="scene-motion-button" type="button" data-action="enable-motion">Enable phone motion</button>
      <span class="scene-motion-message" role="status" aria-live="polite">${motionMessage}</span>
    </div>
    <div class="immersive-motion-tip" role="note">
      <span class="motion-tip-icon" aria-hidden="true">✦</span>
      <span><strong>Want to look around?</strong> Tap <b>Enable phone motion</b> above, allow access, then gently move your phone. You can swipe on a phone or click and drag on a computer. Phone motion is optional.</span>
    </div>`;
}

function gatherFood() {
  return `
    <main id="main-content" class="immersive" tabindex="-1">
      ${forestMarkup()}
      <div class="immersive-ui">
        ${header(2, "GATHER FOOD")}
        ${immersiveControls("woodland")}
        <section class="activity-panel">
          <div class="panel-meta"><span class="eyebrow">ACTIVITY 01</span><strong><b id="food-count">${collected.size}</b>/4 FOUND</strong></div>
          <h2>What belongs on the menu?</h2>
          <p>Look for the glowing food markers! Tap a food item in the woodland or choose its name below. Some items are decoys!</p>
          <div class="mini-progress" role="progressbar" aria-label="Target foods collected" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${collected.size}"><span id="food-progress" style="width:${collected.size / 4 * 100}%"></span></div>
          <p id="food-feedback" class="feedback" role="status" aria-live="polite" aria-atomic="true">${foodFeedback || (activeBird === "swift" ? "Find Moth, Flying insect, Winged ant, and Fly." : "Find Ant, Beetle, Caterpillar, and Grasshopper.")}</p>
          <div class="food-access-list" aria-label="Food choices">
            ${foodItems.map(item => `<button type="button" class="food-pick ${collected.has(item.id) ? "is-collected" : ""}" data-food-pick="${item.id}" ${collected.has(item.id) ? 'disabled aria-pressed=\"true\"' : 'aria-pressed=\"false\"'}><span>${item.name}</span><span class="food-pick-status">${collected.has(item.id) ? "Found ✓" : "Select"}</span></button>`).join("")}
          </div>
          <button id="food-next" class="primary full" data-action="food-next" ${collected.size < 4 ? "disabled" : ""}>Continue to habitat <span>→</span></button>
          <small class="hint">Tap a glowing food illustration to collect it · Or choose a button below</small>
        </section>
      </div>
    </main>`;
}

function habitat() {
  const treeObjects = treeItems.map((item, index) => `
    <a-entity class="habitat-tree-marker" position="${item.position}" look-at="[camera]">
      <a-circle position="0 0 -0.08" radius="${item.halo}" material="shader: flat; color: #f6d66f; opacity: 0.24; transparent: true; side: double"
        animation__glow="property: material.opacity; from: 0.16; to: 0.38; dur: 1150; dir: alternate; loop: true; easing: easeInOutSine"></a-circle>
      <a-ring position="0 0 -0.045" radius-inner="${Number(item.halo) * 0.88}" radius-outer="${Number(item.halo) * 0.98}" material="shader: flat; color: #f0c34e; opacity: 0.95; transparent: true; side: double"
        animation__ring="property: scale; from: 0.94 0.94 0.94; to: 1.08 1.08 1.08; dur: 1250; dir: alternate; loop: true; easing: easeInOutSine"></a-ring>
      <a-image class="habitat-tree-object clickable" data-tree="${item.id}" src="${item.file}" position="0 0 0.02" width="${item.width}" height="${item.height}"
        animation__pop="property: scale; from: 0.01 0.01 0.01; to: 1 1 1; dur: ${620 + index * 90}; delay: ${index * 110}; easing: easeOutBack" material="transparent: true; alphaTest: 0.05; side: double"></a-image>
    </a-entity>`).join("");
  return `
    <main id="main-content" class="immersive" tabindex="-1">
      <div class="forest-world">
        <a-scene id="habitat-scene" embedded aria-label="Interactive 360-degree habitat scene. Use the habitat choice buttons in the activity panel as an alternative." vr-mode-ui="enabled: false" device-orientation-permission-ui="enabled: false" loading-screen="enabled: false" renderer="colorManagement: true; antialias: true">
          <a-assets><img id="forestPanorama2" src="${ASSETS.panorama}"></a-assets>
          <a-sky src="#forestPanorama2" rotation="0 -90 0"></a-sky>
          ${treeObjects}
          <a-entity camera look-controls="enabled: true; magicWindowTrackingEnabled: true; touchEnabled: true; mouseEnabled: true" wasd-controls-enabled="false" position="0 1.6 0"></a-entity>
          <!-- Match the food hunt: mouse/touch raycasting targets only the visible tree PNGs. -->
          <a-entity cursor="rayOrigin: mouse; fuse: false" raycaster="objects: .habitat-tree-object; far: 20; interval: 0"></a-entity>
        </a-scene>
      </div>
      <div class="immersive-ui">
        ${header(3, "FIND THE HABITAT")}
        ${immersiveControls("habitat")}
        <section class="activity-panel habitat-panel">
          <span class="eyebrow">ACTIVITY 02</span>
          <h2>Which tree makes a suitable home?</h2>
          <p>${activeBird === "swift" ? "Choose the open chimney that can provide a nesting or roosting space for the Chimney Swift." : "Choose the tree that offers a nesting cavity for the Red-headed Woodpecker."}</p>
          <div class="tree-options">
            ${treeItems.map(item => `<button type="button" class="tree-choice ${habitatAnswered && item.correct ? "is-correct" : ""}" data-tree-pick="${item.id}" aria-pressed="${habitatAnswered && item.correct ? "true" : "false"}">
              <img src="${item.file}" alt="${item.name}">
              <span>${item.name}</span><b aria-hidden="true">${habitatAnswered && item.correct ? "✓" : "＋"}</b>
            </button>`).join("")}
          </div>
          <p id="habitat-feedback" class="feedback" role="status" aria-live="polite" aria-atomic="true">${habitatFeedback || "Look closely at each tree before choosing."}</p>
          <button class="primary full" data-action="habitat-next" id="habitat-next" ${habitatAnswered ? "" : "disabled"}>Continue to protection <span>→</span></button>
        </section>
      </div>
    </main>`;
}

function protect() {
  const options = activeBird === "swift" ? [
    { id: "keep-chimneys", icon: "🧱", title: "Keep suitable chimneys accessible", desc: "Maintain safe nesting and roosting spaces." },
    { id: "protect-sites", icon: "🏠", title: "Protect known nesting sites", desc: "Plan repairs and changes with nesting birds in mind." },
    { id: "respect", icon: "🤫", title: "Respect wildlife spaces", desc: "Observe swifts without disturbing their nesting places.", correct: true },
    { id: "seal-chimneys", icon: "🚫", title: "Seal every chimney opening", desc: "A tempting but harmful choice — this can remove access to nesting spaces.", correct: false }
  ] : [
    { id: "preserve", icon: "🌳", title: "Protect mature and cavity trees", desc: "Keep important nesting features in the landscape." },
    { id: "native", icon: "🌿", title: "Support native plants", desc: "Help maintain a healthy woodland food web." },
    { id: "respect", icon: "🤫", title: "Respect wildlife spaces", desc: "Observe birds without disturbing their habitat.", correct: true },
    { id: "remove-cavities", icon: "🪓", title: "Remove old and hollow trees", desc: "A tempting but harmful choice — this removes important nesting spaces.", correct: false }
  ];
  return `
    <main id="main-content" class="page protect protect-immersive" tabindex="-1">
      ${header(4, "PROTECT THE BIRD")}
      <div class="protect-backdrop"><img src="${ASSETS.conservation}" alt="${activeBird === "swift" ? "Watercolour woodland clearing with a cottage chimney" : "Watercolour woodland clearing with a person caring for the habitat"}"></div>
      <section class="protect-overlay">
        <span class="eyebrow">ACTIVITY 03</span><h1>Small actions.<br><em>Big impact.</em></h1>
        <p>${activeBird === "swift" ? "Chimney Swifts need safe nesting and roosting spaces. Choose at least two actions that can help protect the places they depend on." : "Healthy habitats need our care. Choose at least two actions that can help protect woodland birds and the places they depend on."}</p>
        <div class="protect-options">
          ${options.map(o => `<button class="protect-choice ${protectionChoices.has(o.id) ? "selected" : ""}" data-protect="${o.id}" aria-pressed="${protectionChoices.has(o.id)}"><span class="choice-icon" aria-hidden="true">${o.icon}</span><span class="choice-copy"><b>${o.title}</b><small>${o.desc}</small></span><span class="choice-check" aria-hidden="true">${protectionChoices.has(o.id) ? "✓" : "+"}</span></button>`).join("")}
        </div>
        <p class="feedback protect-feedback" role="status" aria-live="polite">${protectionFeedback || "Choose at least two helpful actions. Watch out for one decoy!"}</p>
        <div class="protect-actions"><small id="protect-count" role="status" aria-live="polite">${protectionChoices.size}/3 selected · Choose at least 2</small><button class="primary" data-action="finish" ${protectionChoices.size < 2 ? "disabled" : ""}>Complete mission <span>→</span></button></div>
      </section>
    </main>`;
}

function ending() {
  return `
    <main id="main-content" class="page ending ending-immersive" tabindex="-1">
      <div class="ending-backdrop"><img src="${ASSETS.ending}" alt="${activeBird === "swift" ? "Watercolour Chimney Swift flying above a brick chimney" : "Watercolour illustration of Red-headed Woodpeckers around a hollow tree"}"></div>
      <div class="ending-content"><span class="eyebrow">MISSION COMPLETED</span>
        <h1>You did it!</h1>
        <p>${activeBird === "swift" ? "You've explored the Chimney Swift's world, learned about its flying-insect diet and nesting spaces, and chosen ways to help protect the places it depends on." : "You've explored a woodland, learned about food and nesting places, and chosen ways to help protect the habitat of the Red-headed Woodpecker."}</p>
        <div class="ending-note"><span aria-hidden="true">🌱</span><b>Every small action can help nature thrive.</b></div>
        <button class="primary" data-action="restart">Explore again <span>→</span></button>
      </div>
    </main>`;
}

function setupImmersiveControls() {
  const page = app.querySelector(".immersive");
  if (!page) return;

  const openButton = page.querySelector(".scene-open-button");
  const closeButton = page.querySelector(".scene-exit-button");

  const openWorld = (event) => {
    event.preventDefault();
    event.stopPropagation();
    immersiveOpen = true;
    page.classList.add("is-expanded");
    document.body.classList.add("immersive-view-open");
    document.documentElement.classList.add("immersive-view-open");
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    // Inline fixed positioning makes the expanded view reliable on mobile Safari too.
    Object.assign(page.style, {
      position: "fixed", inset: "0", zIndex: "2147483000",
      width: "100vw", height: "100vh", height: "100dvh",
      minHeight: "0", margin: "0", padding: "0", overflow: "hidden"
    });
    const scene = page.querySelector("a-scene");
    if (scene && scene.resize) scene.resize();
    window.dispatchEvent(new Event("resize"));
  };

  const closeWorld = (event) => {
    if (event) { event.preventDefault(); event.stopPropagation(); }
    immersiveOpen = false;
    stopForestAudio();
    page.classList.remove("is-expanded");
    document.body.classList.remove("immersive-view-open");
    document.documentElement.classList.remove("immersive-view-open");
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
    ["position","inset","zIndex","width","height","minHeight","margin","padding","overflow"].forEach(key => page.style[key] = "");
    window.dispatchEvent(new Event("resize"));
  };

  if (openButton) openButton.addEventListener("click", openWorld);
  if (closeButton) closeButton.addEventListener("click", closeWorld);
  page._closeImmersiveView = closeWorld;
}

function render() {
  const views = {
    welcome, birds: birdSelection, meet: meetBird,
    food: gatherFood, habitat, protect, ending
  };
  app.innerHTML = views[screen]();
  const immersivePage = app.querySelector(".immersive");
  if (immersivePage && immersiveOpen) immersivePage.classList.add("is-expanded");
  setupImmersiveControls();
  addGlobalAccessibilityControls();
  if (screen === "food") setupFoodInteractions();
  if (screen === "habitat") setupTreeInteractions();
}

function collectFood(id, sceneElement = null) {
  const item = foodItems.find(food => food.id === id);
  if (!item || collected.has(id)) return;

  const feedback = app.querySelector("#food-feedback");
  if (!item.correct) {
    foodFeedback = `${item.name} is a decoy. Look for ${activeBird === "swift" ? "Moth, Flying insect, Winged ant, and Fly" : "Ant, Beetle, Caterpillar, and Grasshopper"}.`;
    if (feedback) feedback.textContent = foodFeedback;
    return;
  }

  collected.add(id);
  if (sceneElement) sceneElement.setAttribute("visible", "false");
  const pick = app.querySelector(`[data-food-pick="${id}"]`);
  if (pick) {
    pick.disabled = true;
    pick.setAttribute("aria-pressed", "true");
    pick.classList.add("is-collected");
    const status = pick.querySelector(".food-pick-status");
    if (status) status.textContent = "Found ✓";
  }
  const count = app.querySelector("#food-count");
  const bar = app.querySelector("#food-progress");
  const next = app.querySelector("#food-next");
  const progress = app.querySelector('[role="progressbar"]');
  if (count) count.textContent = collected.size;
  if (bar) bar.style.width = `${collected.size / 4 * 100}%`;
  if (progress) progress.setAttribute("aria-valuenow", String(collected.size));
  if (next) next.disabled = collected.size < 4;
  foodFeedback = collected.size === 4
    ? "You found all four target foods. Great exploring!"
    : `Nice find! ${item.name} collected. ${collected.size} of 4 target foods found.`;
  if (feedback) feedback.textContent = foodFeedback;

  // Keep the woodland scene in place and reveal a clear completion moment.
  // The visitor chooses when to continue to the habitat activity.
  if (collected.size === 4) {
    const panel = app.querySelector(".activity-panel");
    const heading = panel && panel.querySelector("h2");
    const instruction = panel && panel.querySelector("h2 + p");
    const choices = panel && panel.querySelector(".food-access-list");
    const hint = panel && panel.querySelector(".hint");
    if (heading) heading.textContent = "Well done, explorer!";
    if (instruction) instruction.textContent = activeBird === "swift" ? "You found all four foods the Chimney Swift catches in flight. Now let's find a suitable nesting place." : "You found all four foods the Red-headed Woodpecker needs. Now let's find a safe place for it to live.";
    if (choices) choices.hidden = true;
    if (hint) hint.hidden = true;
    if (panel && !panel.querySelector(".food-complete-message")) {
      const complete = document.createElement("div");
      complete.className = "food-complete-message";
      complete.innerHTML = `
        <img src="${activeBird === "swift" ? ASSETS.meet : "/assets/woodpecker-meet.png"}" alt="${activeBird === "swift" ? "Chimney Swift" : "Red-headed Woodpecker"}">
        <div><strong>All four food sources found!</strong><span>Your next mission is to choose the right habitat.</span></div>`;
      const nextButton = panel.querySelector("#food-next");
      if (nextButton) panel.insertBefore(complete, nextButton);
    }
    if (next) {
      next.disabled = false;
      next.textContent = "Choose your habitat →";
    }

    // In expanded woodland mode the side activity panel is intentionally hidden.
    // Show a centered completion popup over the scene instead.
    const immersive = app.querySelector(".immersive");
    if (immersive && !immersive.querySelector(".food-completion-overlay")) {
      const overlay = document.createElement("div");
      overlay.className = "food-completion-overlay";
      immersive.classList.add("has-food-complete");
      overlay.innerHTML = `
        <section class="food-completion-dialog habitat-completion-dialog" role="dialog" aria-modal="true" aria-labelledby="food-completion-title">
          <span class="food-completion-kicker">FOOD FOUND · MISSION 1 COMPLETE</span>
          <h2 id="food-completion-title">Wonderful work!</h2>
          <p>${activeBird === "swift" ? "You found all four flying insects the Chimney Swift feeds on: moths, flies, winged ants, and other flying insects." : "You found all four insects this Red-headed Woodpecker needs: ants, beetles, caterpillars, and grasshoppers."}</p>
          <img src="${activeBird === "swift" ? ASSETS.meet : "/assets/woodpecker-meet.png"}" alt="${activeBird === "swift" ? "Chimney Swift" : "Red-headed Woodpecker"}">
          <p class="food-completion-next-copy">Ready to discover the right place for it to live?</p>
          <button type="button" class="primary full" data-action="food-next">Continue to habitat <span>→</span></button>
        </section>`;
      immersive.appendChild(overlay);
      const firstAction = overlay.querySelector("button");
      if (firstAction) firstAction.focus();
    }
  }
}

function setupFoodInteractions() {
  const scene = app.querySelector("a-scene");
  app.querySelectorAll("[data-food-pick]").forEach(button => {
    button.addEventListener("click", () => collectFood(button.dataset.foodPick));
  });
  if (!scene) return;

  const bind = () => {
    app.querySelectorAll(".food-object").forEach(el => {
      el.addEventListener("click", () => collectFood(el.dataset.food, el));
    });
  };
  if (scene.hasLoaded) bind();
  else scene.addEventListener("loaded", bind, { once: true });
}

function setupTreeInteractions() {
  const scene = app.querySelector("#habitat-scene");
  const chooseTree = (id, sceneElement = null) => {
    const isCorrect = id === (activeBird === "swift" ? "chimney" : "dead");
    const feedback = app.querySelector("#habitat-feedback");
    const next = app.querySelector("#habitat-next");
    app.querySelectorAll("[data-tree-pick]").forEach(button => {
      button.classList.remove("selected", "is-wrong", "is-correct");
      button.setAttribute("aria-pressed", "false");
    });
    app.querySelectorAll(`[data-tree-pick="${id}"]`).forEach(option => {
      option.classList.add("selected", isCorrect ? "is-correct" : "is-wrong");
      option.setAttribute("aria-pressed", "true");
    });
    if (isCorrect) {
      if (sceneElement) sceneElement.setAttribute("visible", "false");
      habitatAnswered = true;
      habitatFeedback = activeBird === "swift" ? "That's right! An open, suitable chimney can provide a nesting and roosting place for Chimney Swifts." : "That's right! The standing dead tree has a cavity that can provide a nesting place.";
      if (next) next.disabled = false;
      const immersive = app.querySelector(".immersive");
      if (immersive && !immersive.querySelector(".habitat-completion-overlay")) {
        immersive.classList.add("has-habitat-complete");
        const overlay = document.createElement("div");
        overlay.className = "habitat-completion-overlay";
        overlay.innerHTML = `
          <section class="habitat-completion-dialog" role="dialog" aria-modal="true" aria-labelledby="habitat-completion-title">
            <span class="food-completion-kicker">HABITAT FOUND · MISSION 2 COMPLETE</span>
            <h2 id="habitat-completion-title">Wonderful choice!</h2>
            <p>${activeBird === "swift" ? "You found the open brick chimney — a suitable place for Chimney Swifts to nest and roost." : "You found the standing dead tree with a nesting cavity — just the kind of place this woodpecker needs."}</p>
            <img src="${activeBird === "swift" ? "/assets/chimney/habitat/chimney-correct.png" : "/assets/trees/01_correct_dead_tree_with_cavity.png"}" alt="${activeBird === "swift" ? "Open brick chimney" : "Standing dead tree with a nesting cavity"}">
            <p class="food-completion-next-copy">Ready to discover how to protect its woodland home?</p>
            <button type="button" class="primary full" data-action="habitat-next">Continue to protection <span>→</span></button>
          </section>`;
        immersive.appendChild(overlay);
        const firstAction = overlay.querySelector("button");
        if (firstAction) firstAction.focus();
      }
    } else {
      habitatFeedback = activeBird === "swift" ? "Not quite. Look for the open brick chimney with a clear entrance." : "Not quite. Look for the standing dead tree with a visible cavity.";
      if (next) next.disabled = true;
    }
    if (feedback) feedback.textContent = habitatFeedback;
  };

  app.querySelectorAll("[data-tree-pick]").forEach(button => {
    button.addEventListener("click", () => chooseTree(button.dataset.treePick));
  });
  if (!scene) return;
  const bind = () => app.querySelectorAll(".habitat-tree-object").forEach(el => {
    el.addEventListener("click", () => chooseTree(el.dataset.tree, el));
  });
  if (scene.hasLoaded) bind();
  else scene.addEventListener("loaded", bind, { once: true });
}

async function enablePhoneMotion() {
  const message = app.querySelector(".scene-motion-message");
  const button = app.querySelector(".scene-motion-button");
  const say = (text) => { if (message) message.textContent = text; };

  if (!window.isSecureContext) {
    say("Phone movement needs an HTTPS address. Open the project using an HTTPS preview link. Swipe still works.");
    return;
  }

  const Orientation = window.DeviceOrientationEvent;
  if (!Orientation) {
    say("This browser does not provide phone-orientation sensors. Swipe to look around instead.");
    return;
  }

  try {
    // This permission call must happen directly from the user's tap on iOS Safari.
    let permission = "granted";
    if (typeof Orientation.requestPermission === "function") {
      permission = await Orientation.requestPermission();
    }
    if (permission !== "granted") {
      say("Motion access was not granted. Check Safari's Motion & Orientation Access setting and try again.");
      return;
    }

    const scene = app.querySelector(".immersive.is-expanded a-scene") ||
                  app.querySelector(".immersive a-scene");
    if (!scene) {
      say("The woodland is still loading. Please wait and tap again.");
      return;
    }

    // Wait until A-Frame has initialized look-controls and its permission component.
    if (!scene.hasLoaded) {
      await new Promise(resolve => scene.addEventListener("loaded", resolve, { once: true }));
    }

    const permissionUI = scene.components && scene.components["device-orientation-permission-ui"];
    if (permissionUI) permissionUI.permissionGranted = true;

    // A-Frame look-controls subscribes to this exact event when iOS requires permission.
    scene.emit("deviceorientationpermissiongranted", {}, false);

    let gotReading = false;
    const onReading = (event) => {
      if (event.alpha == null && event.beta == null && event.gamma == null) return;
      gotReading = true;
      say("Phone sensor is sending movement data. Turn gently to explore the 360° woodland.");
      if (button) button.textContent = "Phone movement enabled ✓";
      window.removeEventListener("deviceorientation", onReading);
    };
    window.addEventListener("deviceorientation", onReading);

    say("Permission granted. Waiting for the phone sensor…");
    window.setTimeout(() => {
      if (!gotReading) {
        say("No sensor readings yet. Check iPhone Settings > Safari > Motion & Orientation Access, reload the page, and try again. You can still swipe.");
        window.removeEventListener("deviceorientation", onReading);
      }
    }, 3500);
  } catch (error) {
    say("Safari could not enable motion sensors. Open this page directly in Safari over HTTPS and try again.");
  }
}

app.addEventListener("click", (event) => {
  const openControl = event.target.closest(".scene-open-button");
  if (openControl) {
    event.preventDefault();
    event.stopPropagation();
    const page = openControl.closest(".immersive");
    if (page && !page.classList.contains("is-expanded")) {
      immersiveOpen = true;
      page.classList.add("is-expanded");
      document.body.classList.add("immersive-view-open");
      document.documentElement.classList.add("immersive-view-open");
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      Object.assign(page.style, {
        position: "fixed", inset: "0", zIndex: "2147483000",
        width: "100vw", height: "100vh", minHeight: "0",
        margin: "0", padding: "0", overflow: "hidden"
      });
      const scene = page.querySelector("a-scene");
      if (scene && scene.resize) scene.resize();
      requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
    }
    return;
  }

  const closeControl = event.target.closest(".scene-exit-button");
  if (closeControl) {
    event.preventDefault();
    event.stopPropagation();
    const page = closeControl.closest(".immersive");
    if (page) {
      immersiveOpen = false;
      stopForestAudio();
      page.classList.remove("is-expanded");
      document.body.classList.remove("immersive-view-open");
      document.documentElement.classList.remove("immersive-view-open");
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      ["position","inset","zIndex","width","height","minHeight","margin","padding","overflow"].forEach(key => page.style[key] = "");
      window.dispatchEvent(new Event("resize"));
    }
    return;
  }

  const protectButton = event.target.closest("[data-protect]");
  if (protectButton) {
    const id = protectButton.dataset.protect;
    if (id === (activeBird === "swift" ? "seal-chimneys" : "remove-cavities")) {
      protectionFeedback = activeBird === "swift" ? "That's a decoy! Sealing every chimney can remove access to nesting and roosting spaces. Choose actions that protect suitable sites instead." : "That's a decoy! Removing old and hollow trees takes away important nesting cavities. Choose actions that protect the woodland instead.";
    } else {
      protectionFeedback = "";
      if (protectionChoices.has(id)) protectionChoices.delete(id);
      else protectionChoices.add(id);
    }
    render();
    return;
  }

  const button = event.target.closest("[data-action]");
  if (!button || button.disabled) return;

  switch (button.dataset.action) {
    case "expand-world":
    case "collapse-world":
      return;
    case "toggle-audio": {
      if (!forestAudio) startForestAudio();
      else if (forestAudio.paused) startForestAudio();
      else stopForestAudio();
      const audioButton = app.querySelector(".scene-audio-button");
      if (audioButton) { const on = !!forestAudio && !forestAudio.paused; audioButton.textContent = on ? "Turn forest sound off" : "Turn forest sound on"; audioButton.setAttribute("aria-pressed", String(on)); }
      return;
    }
    case "enable-motion": {
      const tip = app.querySelector(".immersive-motion-tip");
      if (tip) tip.classList.add("is-dismissed");
      enablePhoneMotion();
      return;
    }
    case "begin": screen = "birds"; break;
    case "choose-red": setBird("red"); screen = "meet"; break;
    case "choose-swift": setBird("swift"); screen = "meet"; break;
    case "start-food":
      immersiveOpen = false; motionMessage = ""; collected = new Set(); foodFeedback = ""; screen = "food"; break;
    case "food-next":
      if (collected.size === 4) { immersiveOpen = false; motionMessage = ""; screen = "habitat"; habitatAnswered = false; habitatFeedback = ""; }
      break;
    case "habitat-next":
      if (habitatAnswered) { immersiveOpen = false; screen = "protect"; protectionChoices = new Set(); protectionFeedback = ""; }
      break;
    case "finish":
      if (protectionChoices.size >= 2) screen = "ending";
      break;
    case "restart":
      setBird("red");
      immersiveOpen = false; motionMessage = ""; collected = new Set(); habitatAnswered = false; protectionChoices = new Set();
      foodFeedback = ""; habitatFeedback = ""; protectionFeedback = ""; screen = "welcome"; break;
    case "back":
      immersiveOpen = false;
      if (screen === "meet") screen = "birds";
      else if (screen === "food") screen = "meet";
      else if (screen === "habitat") screen = "food";
      else if (screen === "protect") screen = "habitat";
      else screen = "welcome";
      break;
    case "back-welcome": screen = "welcome"; break;
  }
  render();
});

render();
// Try to start ambience automatically. Most browsers block audible autoplay until a gesture;
// if blocked, retry on the first user interaction while the sound toggle remains available.
startForestAudio();
document.addEventListener("pointerdown", () => {
  if (audioEnabled && (!forestAudio || forestAudio.paused)) startForestAudio();
}, { once: true });
document.addEventListener("keydown", () => {
  if (audioEnabled && (!forestAudio || forestAudio.paused)) startForestAudio();
}, { once: true });

window.addEventListener("keydown", (event) => {
  const dialog = app.querySelector('[role="dialog"][aria-modal="true"]');
  if (event.key === "Tab" && dialog) {
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])')];
    if (focusable.length) {
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  }
  if (event.key === "Escape" && immersiveOpen) {
    const page = app.querySelector(".immersive");
    if (page && page._closeImmersiveView) page._closeImmersiveView();
  }
});
