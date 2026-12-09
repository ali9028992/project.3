// Get the current year
let currentYear = new Date().getFullYear();

let myName = "Ali arafat";

// Calculate how many chests i opened in the treasure hour?
let workDays = 15;
let chipsPerDay = 0.6;
let totalChips = workDays * chipsPerDay;

let footerText = document.getElementById("footer-text");

let greeting = "Hoi " + myName + "!";
// greeting is now: Hoi Ali Arafat!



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

