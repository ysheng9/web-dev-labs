"use strict";
// Ye Sheng — Lab 12
/* Lab9 test code
console.log("1. Starting");
setTimeout(function () {
  console.log("2. This runs later");
}, 1000);
console.log("3. This runs immediately");
*/
// ===== Lab 10: localStorage feature detection + safe helpers =====
const canUseStorage = (() => {
    if (typeof localStorage === "undefined")
        return false;
    try {
        const testKey = "__lab10_test__";
        localStorage.setItem(testKey, "1");
        localStorage.removeItem(testKey);
        return true;
    }
    catch (error) {
        return false;
    }
})();
function storageGet(key) {
    if (!canUseStorage)
        return null;
    try {
        return localStorage.getItem(key);
    }
    catch (error) {
        return null;
    }
}
function storageSet(key, value) {
    if (!canUseStorage)
        return;
    try {
        localStorage.setItem(key, value);
    }
    catch (error) {
        // Storage blocked or quota exceeded — fail silently, page still works
    }
}
function getStoredTheme() {
    return storageGet("theme") === "dark" ? "dark" : "light";
    //Testing for lab12
    //return "blue";
}
function applyStoredTheme() {
    if (getStoredTheme() === "dark") {
        document.body.classList.add("dark");
    }
    else {
        document.body.classList.remove("dark");
    }
}
// Apply saved theme immediately on load (replaces Lab 10 direct check)
applyStoredTheme();
// ===== Lab 7 Part 2: Variables, data types, operators, template literals =====
const userName = "Ada";
let labsCompleted = 6;
let isEnrolled = false;
labsCompleted = labsCompleted + 1;
console.log(`${userName} has completed ${labsCompleted} labs.`);
// Lab 12 Part 1: precise DOM element types via generic querySelector
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");
const likeMessage = document.querySelector("#like-message");
// Part 3: update display and reward message
function updateLikeDisplay(count) {
    if (likeCount) {
        likeCount.textContent = `${count} likes`;
    }
    if (likeMessage) {
        if (count >= 10) {
            likeMessage.textContent = "Wow, thanks for all the likes!";
        }
        else if (count >= 5) {
            likeMessage.textContent = "Glad you like it!";
        }
        else {
            likeMessage.textContent = "";
        }
    }
}
// Part 5 / Graduate: closure-based counter — likes is private
function createLikeCounter() {
    // Lab 10 Part 1: restore saved count on load
    // getItem returns a string or null; Number(null) is NaN, Number("0") is 0
    let likes = Number(storageGet("likes")) || 0;
    return {
        increment() {
            likes = likes + 1;
            // Lab 10 Part 1: save the new count every time it changes
            storageSet("likes", likes.toString());
            updateLikeDisplay(likes);
        },
        getLikes() {
            return likes;
        }
    };
}
const counter = createLikeCounter();
// Initialize display with the saved count, keeps UI in sync
updateLikeDisplay(counter.getLikes());
// Named function for the click handler (Part 1: split logic into named functions)
function handleLikeClick() {
    counter.increment();
}
// Lab 12 Part 1: guard both elements before using them
if (likeBtn && likeCount) {
    likeBtn.addEventListener("click", handleLikeClick);
}
else {
    console.warn("Like button or count element missing from the page");
}
// ===== Lab 12 Part 2: union types + typeof narrowing =====
function formatLikes(value) {
    if (typeof value === "string") {
        return `${parseInt(value, 10)} likes`;
    }
    return `${value} likes`;
}
// Confirm both a number and a numeric string are accepted
console.log(formatLikes(7)); // "7 likes"
console.log(formatLikes("7")); // "7 likes"
// ===== Lab 8 Part 2: Arrays and Loops =====
const goals = [
    "Learn responsive web design",
    "Master JavaScript DOM manipulation",
    "Understand CSS Flexbox and Grid",
    "Git" // fourth goal added in one line
];
const goalsList = document.querySelector("#goals-list");
if (goalsList) {
    const list = goalsList;
    goals.forEach(function (goal) {
        const item = document.createElement("li");
        item.textContent = goal;
        list.appendChild(item);
    });
}
else {
    console.warn("goals-list not found on this page");
}
// ===== Lab 7 Part 4 / Lab 8 / Lab 10 Part 2 / Lab 12 Part 4: Dark mode toggle + persistence =====
const themeBtn = document.querySelector("#theme-btn");
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("dark");
        // Lab 10 Part 2 + Lab 12 Part 4: remember the visitor's choice as a Theme
        const isDark = document.body.classList.contains("dark");
        const nextTheme = isDark ? "dark" : "light";
        storageSet("theme", nextTheme);
    });
}
else {
    console.warn("theme-btn not found on this page");
}
function demoPartialLocation() {
    const empty = {};
    console.log(`PartialLocation with no properties at all is valid: ${JSON.stringify(empty)}`);
}
function demoFixedLocation() {
    const fixed = {
        latitude: 41.88,
        longitude: -87.63,
        accuracy: 10,
    };
    console.log(`FixedLocation value (read-only, all three properties guaranteed present): ` +
        `${fixed.latitude} ${fixed.longitude} ${fixed.accuracy}`);
    // Uncomment the line below and run `npx tsc` to capture the required
    // Readonly compiler error screenshot, then comment it back out.
    //fixed.latitude = 50;
}
demoPartialLocation();
demoFixedLocation();
const locationBtn = document.querySelector("#location-btn");
const locationDisplay = document.querySelector("#location-display");
if (locationBtn && locationDisplay) {
    const display = locationDisplay;
    locationBtn.addEventListener("click", function () {
        // Part 4: feature detection — older or privacy-focused browsers
        if (!("geolocation" in navigator)) {
            display.textContent = "Geolocation isn't supported.";
            return;
        }
        display.textContent = "Requesting location...";
        navigator.geolocation.getCurrentPosition(
        // Success callback (Lab 12 Part 3: build a typed UserLocation object)
        function (position) {
            const here = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                accuracy: position.coords.accuracy,
            };
            display.textContent =
                `You're near ${here.latitude.toFixed(2)}, ${here.longitude.toFixed(2)}`;
        }, 
        // Error callback — permission denied, timeout, or unavailable
        function (error) {
            display.textContent = "Location access was denied.";
            console.warn(error);
        });
    });
}
else {
    console.warn("location button/display not found on this page");
}
// ===== Lab 9 Part 2 & 3: Promise + async/await =====
function getGreetingAfterDelay() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("Hello from the future!");
        }, 800);
    });
}
// Part 2 的 .then 写法，确认后可注释掉
// getGreetingAfterDelay().then(function (message) {
//   console.log(message);
// });
// Part 3：async/await 写法
async function showGreeting() {
    const message = await getGreetingAfterDelay();
    console.log(message);
}
showGreeting();
const factBtn = document.querySelector("#fact-btn");
const factDisplay = document.querySelector("#fact-display");
// Lab 12 Part 5: explicit Promise<void> return type
async function loadFact() {
    if (!factDisplay)
        return;
    factDisplay.textContent = "Loading...";
    try {
        const response = await fetch("https://catfact.ninja/fact");
        if (!response.ok) {
            throw new Error("Server responded with an error");
        }
        const data = await response.json();
        factDisplay.textContent = data.fact;
    }
    catch (error) {
        factDisplay.textContent = "Couldn't load a fact right now. Try again.";
        console.error(error);
    }
}
if (factBtn) {
    factBtn.addEventListener("click", loadFact);
}
else {
    console.warn("fact-btn not found on this page");
}
async function timeSequential() {
    const url = "https://catfact.ninja/fact";
    console.time("sequential");
    const a = await (await fetch(url)).json();
    const b = await (await fetch(url)).json();
    console.timeEnd("sequential");
    console.log("sequential results", a, b);
}
async function timeConcurrent() {
    const url = "https://catfact.ninja/fact";
    console.time("concurrent");
    const [respA, respB] = await Promise.all([fetch(url), fetch(url)]);
    const a = await respA.json();
    const b = await respB.json();
    console.timeEnd("concurrent");
    console.log("concurrent results", a, b);
}
async function runTimingTests() {
    await timeSequential();
    await timeConcurrent();
}
// ===== Lab 11 Part 3: deliberate type error (removed after screenshot) =====
// let brokenLikes: number = "five"; // Type 'string' is not assignable to type 'number'
// ===== Lab 11 Graduate Extension: generic save/load helpers =====
function saveToStorage(key, value) {
    const json = JSON.stringify(value);
    if (json !== undefined) {
        storageSet(key, json);
    }
}
function loadFromStorage(key) {
    const raw = storageGet(key);
    if (raw === null)
        return null;
    return JSON.parse(raw);
}
// Demonstrate the generic helpers with two different real types.
const demoLikes = 5;
saveToStorage("lab11Likes", demoLikes);
const loadedLikes = loadFromStorage("lab11Likes");
console.log("Loaded likes:", loadedLikes);
const sampleFact = {
    fact: "Cats sleep for around 16 hours a day.",
    length: 37
};
saveToStorage("lab11Fact", sampleFact);
const loadedFact = loadFromStorage("lab11Fact");
console.log("Loaded fact:", loadedFact?.fact);
