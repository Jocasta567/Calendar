const monthYear = document.getElementById("month-year");
const daysContainer = document.getElementById("days");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const reminderPopup = document.getElementById("reminder-popup");
const selectedDateEl = document.getElementById("selected-date");
const reminderInput = document.getElementById("reminder-input");
const reminderList = document.getElementById("reminder-list");

let date = new Date();
let reminders = {}; // store reminders as { "YYYY-MM-DD": ["Task1","Task2"] }
let selectedDate = "";

function renderCalendar() {
  const year = date.getFullYear();
  const month = date.getMonth();

  const monthNames = [
    "January","February","March","April","May","June",
    "July","August","September","October","November","December"
  ];
  monthYear.innerText = `${monthNames[month]} ${year}`;
  daysContainer.innerHTML = "";

  const firstDay = new Date(year, month, 1).getDay();
  const lastDate = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement("div");
    daysContainer.appendChild(empty);
  }

  for (let i = 1; i <= lastDate; i++) {
    const day = document.createElement("div");
    day.innerText = i;

    let today = new Date();
    if (
      i === today.getDate() &&
      year === today.getFullYear() &&
      month === today.getMonth()
    ) {
      day.classList.add("today");
    }

    // Check if day has reminder
    const dateKey = `${year}-${month+1}-${i}`;
    if (reminders[dateKey]) {
      day.style.background = "#48dbfb"; // highlight with blue
      day.style.color = "white";
    }

    day.addEventListener("click", () => openPopup(dateKey));
    daysContainer.appendChild(day);
  }
}

function openPopup(dateKey) {
  selectedDate = dateKey;
  selectedDateEl.innerText = `Reminders for ${dateKey}`;
  reminderInput.value = "";
  reminderList.innerHTML = "";

  if (reminders[dateKey]) {
    reminders[dateKey].forEach(r => {
      const li = document.createElement("li");
      li.innerText = r;
      reminderList.appendChild(li);
    });
  }

  reminderPopup.style.display = "flex";
}

function closePopup() {
  reminderPopup.style.display = "none";
}

function saveReminder() {
  if (!reminderInput.value.trim()) return;

  if (!reminders[selectedDate]) {
    reminders[selectedDate] = [];
  }
  reminders[selectedDate].push(reminderInput.value.trim());

  reminderInput.value = "";
  renderCalendar();
  openPopup(selectedDate);
}

// Navigation
prevBtn.addEventListener("click", () => {
  date.setMonth(date.getMonth() - 1);
  renderCalendar();
});

nextBtn.addEventListener("click", () => {
  date.setMonth(date.getMonth() + 1);
  renderCalendar();
});

renderCalendar();
