/**
 * Silly Story Generator
 * Inspired by MDN — modular, array-driven random story builder.
 */

// ── Story data arrays (10 items each → 10,000+ unique combos) ──

const characters = [
  "a dancing penguin 🐧",
  "a time-travelling grandma 👵",
  "a ninja squirrel 🐿️",
  "a confused robot 🤖",
  "a pirate cat 🏴‍☠️",
  "a wizard who only speaks in rhymes 🧙",
  "a superhero hamster 🦸",
  "a ghost who loves karaoke 👻",
  "a detective duck 🦆",
  "a yoga instructor T-Rex 🦖",
];

const places = [
  "inside a giant bowl of spaghetti 🍝",
  "at the top of Mount Cereal 🏔️",
  "in a submarine made of cheese 🧀",
  "on the moon's discount supermarket 🌙",
  "behind the sofa where lost socks live 🛋️",
  "inside a vending machine in Tokyo 🗼",
  "at a library where books read you 📚",
  "in a hot-air balloon over Narnia 🎈",
  "at a disco for vegetables 🥦",
  "inside a cloud that smells like popcorn ☁️",
];

const actions = [
  "attempted to juggle flaming marshmallows 🔥",
  "tried to teach a goldfish to breakdance 💃",
  "accidentally invented a new dance called 'The Wobble' 🕺",
  "challenged a mailbox to a staring contest 👀",
  "built a rocket out of rubber ducks 🚀",
  "entered a talent show with a kazoo solo 🎺",
  "started a flash mob in a library 📖",
  "tried to communicate with pigeons via interpretive dance 🕊️",
  "opened a pop-up restaurant serving only glitter ✨",
  "attempted to break the world record for longest yawn 😴",
];

const objects = [
  "a rubber chicken named Gerald 🐔",
  "a golden umbrella that only works on Tuesdays ☂️",
  "a sentient toaster with strong opinions 🍞",
  "a pair of socks that never match 🧦",
  "a magic pencil that draws in 3D ✏️",
  "a briefcase full of imaginary money 💼",
  "a trophy for 'Most Enthusiastic Sneezer' 🏆",
  "a compass that always points to the nearest pizza 🍕",
  "a helmet made entirely of bubble wrap 🫧",
  "a diary written by a very dramatic potato 🥔",
];

const gradients = [
  ["#667eea", "#764ba2"],
  ["#f093fb", "#f5576c"],
  ["#4facfe", "#00f2fe"],
  ["#43e97b", "#38f9d7"],
  ["#fa709a", "#fee140"],
  ["#a18cd1", "#fbc2eb"],
  ["#ff9a9e", "#fecfef"],
  ["#ffecd2", "#fcb69f"],
  ["#a1c4fd", "#c2e9fb"],
  ["#d4fc79", "#96e6a1"],
];

// ── State ─────────────────────────────────────────────────────

let lastStoryKey = null;

// ── DOM refs ────────────────────────────────────────────────────

const form = document.getElementById("story-form");
const nameInput = document.getElementById("name");
const storySection = document.getElementById("story-section");
const loader = document.getElementById("loader");
const storyCard = document.getElementById("story-card");
const storyText = document.getElementById("story-text");
const copyBtn = document.getElementById("copy-btn");
const againBtn = document.getElementById("again-btn");

// ── Utility functions ───────────────────────────────────────────

/** Pick a random item from an array */
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/** Get selected unit system: "uk" or "us" */
function getUnitSystem() {
  const selected = document.querySelector('input[name="units"]:checked');
  return selected ? selected.value : "uk";
}

/** Resolve display name — default to Bob if empty */
function getName() {
  const value = nameInput.value.trim();
  return value || "Bob";
}

/** Generate weight & temperature strings based on unit system */
function getMeasurements(units) {
  const weightKg = Math.floor(Math.random() * 50) + 40;
  const tempC = Math.floor(Math.random() * 35) + 5;

  if (units === "uk") {
    const stone = (weightKg * 0.157473).toFixed(1);
    return { weight: `${stone} stone`, temp: `${tempC}°C` };
  }

  const pounds = Math.round(weightKg * 2.20462);
  const fahrenheit = Math.round((tempC * 9) / 5 + 32);
  return { weight: `${pounds} pounds`, temp: `${fahrenheit}°F` };
}

/** Build a unique key to detect duplicate consecutive stories */
function storyKey(parts) {
  return parts.join("|");
}

/** Assemble the full story string */
function buildStory(name, character, place, action, object, measurements) {
  return (
    `It was ${measurements.temp} when ${name}, who weighs ${measurements.weight}, ` +
    `met ${character} ${place}. Together they ${action} while holding ` +
    `${object}. The crowd went wild! 🎉`
  );
}

/** Generate story parts, avoiding duplicate consecutive combos */
function generateStoryParts() {
  let parts;
  let key;
  let attempts = 0;
  const maxAttempts = 20;

  do {
    parts = {
      character: randomItem(characters),
      place: randomItem(places),
      action: randomItem(actions),
      object: randomItem(objects),
    };
    key = storyKey([parts.character, parts.place, parts.action, parts.object]);
    attempts++;
  } while (key === lastStoryKey && attempts < maxAttempts);

  lastStoryKey = key;
  return parts;
}

/** Apply a random gradient to the page background */
function setRandomGradient() {
  const [c1, c2] = randomItem(gradients);
  document.body.style.background = `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`;
}

/** Show loader, wait 1s, then reveal story with fade-in */
function showStoryWithDelay(story) {
  storySection.classList.remove("hidden");
  storyCard.classList.add("hidden");
  loader.classList.remove("hidden");

  setTimeout(() => {
    loader.classList.add("hidden");
    storyText.textContent = story;

    storyCard.classList.remove("hidden");
    storyCard.style.animation = "none";
    storyCard.offsetHeight;
    storyCard.style.animation = "";
  }, 1000);
}

/** Main generate handler */
function handleGenerate(event) {
  if (event) event.preventDefault();

  const name = getName();
  const units = getUnitSystem();
  const measurements = getMeasurements(units);
  const parts = generateStoryParts();

  const story = buildStory(
    name,
    parts.character,
    parts.place,
    parts.action,
    parts.object,
    measurements
  );

  setRandomGradient();
  showStoryWithDelay(story);
}

/** Copy story text to clipboard */
async function handleCopy() {
  const text = storyText.textContent;
  try {
    await navigator.clipboard.writeText(text);
    const original = copyBtn.textContent;
    copyBtn.textContent = "✅ Copied!";
    setTimeout(() => {
      copyBtn.textContent = original;
    }, 2000);
  } catch {
    copyBtn.textContent = "❌ Copy failed";
    setTimeout(() => {
      copyBtn.textContent = "📋 Copy Story";
    }, 2000);
  }
}

// ── Event listeners ─────────────────────────────────────────────

form.addEventListener("submit", handleGenerate);
againBtn.addEventListener("click", handleGenerate);
copyBtn.addEventListener("click", handleCopy);
