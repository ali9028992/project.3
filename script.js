
const banner = document.getElementById("cookie-banner");
const cookieText = document.getElementById("cookie-text");
const acceptButton = document.getElementById("accept-button");
const refuseButton = document.getElementById("refuse-button");
const refuseAgainButton = document.getElementById("refuse-again-button");

function acceptCookies() {
    banner.style.display = "none";
}

function refuseCookies() {
    cookieText.textContent = "Weet je het zeker? Zonder cookies werkt niet alles even goed.";
    refuseButton.style.display = "none";
    refuseAgainButton.style.display = "inline-block";
}

function refuseAgain() {
    cookieText.textContent = "Oké, geen probleem. Je keuze is genoteerd.";
    refuseAgainButton.style.display = "none";
    acceptButton.textContent = "Sluiten";
}

// Get the current hour
let hour = new Date().getHours();

let greeting = document.getElementById("greeting");

// Change greeting and color depending on the time

if (hour < 6) {
    greeting.innerHTML = "Nog wakker? Nog een potje zeker? ";
    greeting.style.backgroundColor = "darkblue";

} else if (hour < 12) {
    greeting.innerHTML = "Goedemorgen! Al ontbeten? ";
    greeting.style.backgroundColor = "lightyellow";

} else if (hour < 18) {
    greeting.innerHTML = "Goedemiddag! Nog even doorknallen? ";
    greeting.style.backgroundColor = "orange";

} else {
    greeting.innerHTML = "Goedenavond! Tijd voor een potje? ";
    greeting.style.backgroundColor = "purple";
}

let isDark = false;

// Switch to light mode
function lightMode() {
    document.body.style.backgroundColor = "green";
    document.body.style.color = "black";
}

// Switch to dark mode
function darkMode() {
    document.body.style.backgroundColor = "#181818";
    document.body.style.color = "green";
}
let clickcount = 0; 
// Toggle between light and dark mode
function toggleTheme() {
    if (isDark === false) {
        darkMode();
        isDark = true;
        document.getElementById("theme-button").innerHTML = "Light";
    } else {
        lightMode();
        isDark = false;
        document.getElementById("theme-button").innerHTML = "Dark";
    }
}

// Select the menu button and navigation links
let menuButton = document.getElementById("menu-button");
let navLinks = document.getElementById("nav-links");

// Track if the menu is open
let menuOpen = false;

// Listen for button clicks
if (menuButton && navLinks) {
    menuButton.addEventListener("click", toggleMenu);
}

// Function to open and close the menu
function toggleMenu() {
    if (menuOpen === false) {
        navLinks.classList.add("open");
        menuButton.innerHTML = "✕";
        menuOpen = true;
    } else {
        navLinks.classList.remove("open");
        menuButton.innerHTML = "☰";
        menuOpen = false;
    }
}

