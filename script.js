// DOM Elements
const dateInput = document.getElementById("date-input");
const errorMsg = document.getElementById("error-msg");
const calcBtn = document.getElementById("calc-age-btn");

// Outputs
const yearsEl = document.getElementById("years");
const monthsEl = document.getElementById("months");
const daysEl = document.getElementById("days");

// Extra outputs
const exactAgeEl = document.getElementById("exactAge");
const totalDaysEl = document.getElementById("totalDays");
const totalWeeksEl = document.getElementById("totalWeeks");
const totalHoursEl = document.getElementById("totalHours");
const totalMinutesEl = document.getElementById("totalMinutes");
const totalSecondsEl = document.getElementById("totalSeconds");

const heartbeatsEl = document.getElementById("heartbeats");
const breathsEl = document.getElementById("breaths");
const stepsEl = document.getElementById("steps");
const sleepEl = document.getElementById("sleep");

const dayOfWeekEl = document.getElementById("dayOfWeek");
const zodiacEl = document.getElementById("zodiac");
const chineseZodiacEl = document.getElementById("chineseZodiac");
const fullMoonsEl = document.getElementById("fullMoons");
const nextBirthdayEl = document.getElementById("nextBirthday");

const day10kEl = document.getElementById("day10k");
const billionSecondsEl = document.getElementById("billionSeconds");

// Theme toggle
document.getElementById("toggle-theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const icon = document.querySelector("#toggle-theme i");
  if (document.body.classList.contains("dark")) {
    icon.className = "fas fa-sun";
    document.querySelector("#toggle-theme").innerHTML = '<i class="fas fa-sun"></i> Toggle Light Mode';
  } else {
    icon.className = "fas fa-moon";
    document.querySelector("#toggle-theme").innerHTML = '<i class="fas fa-moon"></i> Toggle Dark Mode';
  }
});

// Calculate button
calcBtn.addEventListener("click", ageCalculate);
dateInput.addEventListener("keyup", (e) => {
  if (e.key === "Enter") ageCalculate();
});

// Initialize with today's date
dateInput.valueAsDate = new Date();

function ageCalculate() {
  const today = new Date();
  const inputDate = new Date(dateInput.value);

  if (!dateInput.value) {
    showError("Please select a date!");
    return;
  }

  if (inputDate > today) {
    showError("Not Born Yet!");
    resetResults();
    return;
  }

  errorMsg.textContent = "";
  calcBtn.disabled = true;
  calcBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Calculating...';

  // Add slight delay for animation effect
  setTimeout(() => {
    calculateAndDisplay(inputDate, today);
    calcBtn.disabled = false;
    calcBtn.innerHTML = '<i class="fas fa-calculator"></i> Calculate';
  }, 800);
}

function calculateAndDisplay(inputDate, today) {
  const diffMs = today - inputDate;

  let years = today.getFullYear() - inputDate.getFullYear();
  let months = today.getMonth() - inputDate.getMonth();
  let days = today.getDate() - inputDate.getDate();

  // Adjust for negative days/months
  if (days < 0) {
    months--;
    // Get the number of days in the previous month
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // Exact values
  const totalSeconds = Math.floor(diffMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);
  const totalWeeks = Math.floor(totalDays / 7);

  // Fun stats
  const heartbeats = totalMinutes * 72;
  const breaths = totalMinutes * 16;
  const steps = totalDays * 7000;
  const sleepHours = totalDays * 8;

  // Astronomy & zodiacs
  const dayOfWeek = inputDate.toLocaleString("en-US", { weekday: "long" });
  const zodiac = getZodiac(inputDate);
  const chineseZodiac = getChineseZodiac(inputDate.getFullYear());
  const fullMoons = Math.floor(totalDays / 29.53);
  const nextBirthday = getNextBirthday(inputDate, today);

  // Milestones
  const day10k = new Date(inputDate.getTime() + 10000 * 24 * 60 * 60 * 1000);
  const billionSec = new Date(inputDate.getTime() + 1_000_000_000 * 1000);

  // Animate numbers
  animateValue(yearsEl, 0, years, 1000);
  animateValue(monthsEl, 0, months, 1000);
  animateValue(daysEl, 0, days, 1000);

  // Display other values
  exactAgeEl.textContent = `${years}y ${months}m ${days}d`;
  animateValue(totalDaysEl, 0, totalDays, 1500, true);
  animateValue(totalWeeksEl, 0, totalWeeks, 1500, true);
  animateValue(totalHoursEl, 0, totalHours, 1500, true);
  animateValue(totalMinutesEl, 0, totalMinutes, 1500, true);
  animateValue(totalSecondsEl, 0, totalSeconds, 1500, true);

  animateValue(heartbeatsEl, 0, heartbeats, 1500, true);
  animateValue(breathsEl, 0, breaths, 1500, true);
  animateValue(stepsEl, 0, steps, 1500, true);
  animateValue(sleepEl, 0, sleepHours, 1500, true);

  dayOfWeekEl.textContent = dayOfWeek;
  zodiacEl.textContent = zodiac;
  chineseZodiacEl.textContent = chineseZodiac;
  animateValue(fullMoonsEl, 0, fullMoons, 1500, true);
  nextBirthdayEl.textContent = nextBirthday;

  day10kEl.textContent = formatDate(day10k);
  billionSecondsEl.textContent = formatDate(billionSec);
  
  // Animate cards in
  animateCards();
}

// Helper: show error
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.classList.add('pulse');
  setTimeout(() => errorMsg.classList.remove('pulse'), 1000);
}

// Helper: Reset results
function resetResults() {
  yearsEl.textContent = "-";
  monthsEl.textContent = "-";
  daysEl.textContent = "-";
  
  const statValues = document.querySelectorAll('.stat-value');
  statValues.forEach(el => el.textContent = "-");
}

// Helper: Western zodiac
function getZodiac(date) {
  const day = date.getDate();
  const month = date.getMonth() + 1;
  if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) return "Aries ♈";
  if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) return "Taurus ♉";
  if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) return "Gemini ♊";
  if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) return "Cancer ♋";
  if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) return "Leo ♌";
  if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) return "Virgo ♍";
  if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) return "Libra ♎";
  if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) return "Scorpio ♏";
  if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) return "Sagittarius ♐";
  if ((month == 12 && day >= 22) || (month == 1 && day <= 19)) return "Capricorn ♑";
  if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) return "Aquarius ♒";
  return "Pisces ♓";
}

// Helper: Chinese zodiac
function getChineseZodiac(year) {
  const animals = [
    "Rat 🐀","Ox 🐂","Tiger 🐅","Rabbit 🐇",
    "Dragon 🐉","Snake 🐍","Horse 🐎","Goat 🐐",
    "Monkey 🐒","Rooster 🐓","Dog 🐕","Pig 🐖"
  ];
  return animals[(year - 4) % 12];
}

// Helper: Next birthday
function getNextBirthday(birthDate, today) {
  let next = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (next < today) next.setFullYear(today.getFullYear() + 1);
  const diffDays = Math.ceil((next - today) / (1000 * 60 * 60 * 24));
  return `${formatDate(next)} (${diffDays} days left)`;
}

// Helper: Format date
function formatDate(date) {
  return date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
}

function animateValue(element, start, end, duration, format = false) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const value = Math.floor(progress * (end - start) + start);
    element.textContent = format ? value.toLocaleString() : value;
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

function animateCards() {
  const cards = document.querySelectorAll('.stats-card');
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, 200 * index);
  });
}

window.addEventListener('load', () => {
  ageCalculate();
});