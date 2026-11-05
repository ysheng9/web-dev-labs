// Ye Sheng — Lab 11

/* Lab9 test code
console.log("1. Starting");
setTimeout(function () {
  console.log("2. This runs later");
}, 1000);
console.log("3. This runs immediately");
*/

// ===== Lab 10: localStorage feature detection + safe helpers =====
const canUseStorage: boolean = (() => {
  if (typeof localStorage === "undefined") return false;
  try {
    const testKey = "__lab10_test__";
    localStorage.setItem(testKey, "1");
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    return false;
  }
})();

function storageGet(key: string): string | null {
  if (!canUseStorage) return null;
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function storageSet(key: string, value: string): void {
  if (!canUseStorage) return;
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    // Storage blocked or quota exceeded — fail silently, page still works
  }
}

// ===== Lab 10 Part 2: apply saved theme immediately on load =====
if (storageGet("theme") === "dark") {
  document.body.classList.add("dark");
}

// ===== Lab 7 Part 2: Variables, data types, operators, template literals =====
const userName: string = "Ada";
let labsCompleted: number = 6;
let isEnrolled: boolean = false;
labsCompleted = labsCompleted + 1;
console.log(`${userName} has completed ${labsCompleted} labs.`);

// ===== Lab 8 Part 1 & 3 & 5: Like counter (Graduate Extension: closure version) =====
interface LikeCounter {
  increment(): void;
  getLikes(): number;
}

const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");

// Part 3: update display and reward message
function updateLikeDisplay(count: number): void {
  if (likeCount) {
    likeCount.textContent = `${count} likes`;
  }

  if (likeMessage) {
    if (count >= 10) {
      likeMessage.textContent = "Wow, thanks for all the likes!";
    } else if (count >= 5) {
      likeMessage.textContent = "Glad you like it!";
    } else {
      likeMessage.textContent = "";
    }
  }
}

// Part 5 / Graduate: closure-based counter — likes is private
function createLikeCounter(): LikeCounter {
  // Lab 10 Part 1: restore saved count on load
  // getItem returns a string or null; Number(null) is NaN, Number("0") is 0
  let likes: number = Number(storageGet("likes")) || 0;

  return {
    increment(): void {
      likes = likes + 1;
      // Lab 10 Part 1: save the new count every time it changes
      storageSet("likes", likes.toString());
      updateLikeDisplay(likes);
    },
    getLikes(): number {
      return likes;
    }
  };
}

const counter: LikeCounter = createLikeCounter();

// Initialize display with the saved count, keeps UI in sync
updateLikeDisplay(counter.getLikes());

// Named function for the click handler (Part 1: split logic into named functions)
function handleLikeClick(): void {
  counter.increment();
}

// Part 4: defensive check for like button
if (likeBtn) {
  likeBtn.addEventListener("click", handleLikeClick);
} else {
  console.warn("like-btn not found on this page");
}

// ===== Lab 8 Part 2: Arrays and Loops =====
const goals: string[] = [
  "Learn responsive web design",
  "Master JavaScript DOM manipulation",
  "Understand CSS Flexbox and Grid",
  "Git" // fourth goal added in one line
];

const goalsList = document.querySelector("#goals-list");

if (goalsList) {
  const list = goalsList;
  goals.forEach(function (goal: string): void {
    const item = document.createElement("li");
    item.textContent = goal;
    list.appendChild(item);
  });
} else {
  console.warn("goals-list not found on this page");
}

// ===== Lab 7 Part 4 / Lab 8 / Lab 10 Part 2: Dark mode toggle + persistence =====
const themeBtn = document.querySelector("#theme-btn");

if (themeBtn) {
  themeBtn.addEventListener("click", function (): void {
    document.body.classList.toggle("dark");

    // Lab 10 Part 2: remember the visitor's choice
    const isDark: boolean = document.body.classList.contains("dark");
    storageSet("theme", isDark ? "dark" : "light");
  });
} else {
  console.warn("theme-btn not found on this page");
}

// ===== Lab 10 Part 3: Geolocation API =====
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");

if (locationBtn && locationDisplay) {
  const display = locationDisplay;
  locationBtn.addEventListener("click", function (): void {
    // Part 4: feature detection — older or privacy-focused browsers
    if (!("geolocation" in navigator)) {
      display.textContent = "Geolocation isn't supported.";
      return;
    }

    display.textContent = "Requesting location...";

    navigator.geolocation.getCurrentPosition(
      // Success callback
      function (position: GeolocationPosition): void {
        const lat = position.coords.latitude.toFixed(2);
        const lon = position.coords.longitude.toFixed(2);
        display.textContent = `You're near ${lat}, ${lon}`;
      },
      // Error callback — permission denied, timeout, or unavailable
      function (error: GeolocationPositionError): void {
        display.textContent = "Location access was denied.";
        console.warn(error);
      }
    );
  });
} else {
  console.warn("location button/display not found on this page");
}

// ===== Lab 9 Part 2 & 3: Promise + async/await =====
function getGreetingAfterDelay(): Promise<string> {
  return new Promise<string>(function (resolve) {
    setTimeout(function (): void {
      resolve("Hello from the future!");
    }, 800);
  });
}

// Part 2 的 .then 写法，确认后可注释掉
// getGreetingAfterDelay().then(function (message) {
//   console.log(message);
// });

// Part 3：async/await 写法
async function showGreeting(): Promise<void> {
  const message: string = await getGreetingAfterDelay();
  console.log(message);
}
showGreeting();

// ===== Lab 9 Part 4 / Lab 11 Part 5: Fetch a cat fact with typed response =====
interface CatFact {
  fact: string;
  length: number;
}

const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");

async function loadFact(): Promise<void> {
  if (!factDisplay) return;

  factDisplay.textContent = "Loading...";

  try {
    const response = await fetch("https://catfact.ninja/fact");

    if (!response.ok) {
      throw new Error("Server responded with an error");
    }

    const data: CatFact = await response.json();
    factDisplay.textContent = data.fact;
  } catch (error) {
    factDisplay.textContent = "Couldn't load a fact right now. Try again.";
    console.error(error);
  }
}

if (factBtn) {
  factBtn.addEventListener("click", loadFact);
} else {
  console.warn("fact-btn not found on this page");
}

async function timeSequential(): Promise<void> {
  const url = "https://catfact.ninja/fact";
  console.time("sequential");

  const a = await (await fetch(url)).json();
  const b = await (await fetch(url)).json();

  console.timeEnd("sequential");
  console.log("sequential results", a, b);
}

async function timeConcurrent(): Promise<void> {
  const url = "https://catfact.ninja/fact";
  console.time("concurrent");

  const [respA, respB] = await Promise.all([fetch(url), fetch(url)]);
  const a = await respA.json();
  const b = await respB.json();

  console.timeEnd("concurrent");
  console.log("concurrent results", a, b);
}

async function runTimingTests(): Promise<void> {
  await timeSequential();
  await timeConcurrent();
}

// ===== Lab 11 Part 3: deliberate type error (removed after screenshot) =====
// let brokenLikes: number = "five"; // Type 'string' is not assignable to type 'number'

// ===== Lab 11 Graduate Extension: generic save/load helpers =====
function saveToStorage<T>(key: string, value: T): void {
  const json = JSON.stringify(value);
  if (json !== undefined) {
    storageSet(key, json);
  }
}

function loadFromStorage<T>(key: string): T | null {
  const raw = storageGet(key);
  if (raw === null) return null;
  return JSON.parse(raw) as T;
}

// Demonstrate the generic helpers with two different real types.
const demoLikes: number = 5;
saveToStorage<number>("lab11Likes", demoLikes);
const loadedLikes = loadFromStorage<number>("lab11Likes");
console.log("Loaded likes:", loadedLikes);

const sampleFact: CatFact = {
  fact: "Cats sleep for around 16 hours a day.",
  length: 37
};
saveToStorage<CatFact>("lab11Fact", sampleFact);
const loadedFact = loadFromStorage<CatFact>("lab11Fact");
console.log("Loaded fact:", loadedFact?.fact);