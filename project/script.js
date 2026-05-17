/* Elevation Strength - script.js */

/* ======================================
   MEMBERSHIP PAGE - Form Validation
   ====================================== */
function validateForm() {
  var errors = [];
  var fullName       = document.getElementById("fullName").value.trim();
  var email          = document.getElementById("email").value.trim();
  var phone          = document.getElementById("phone").value.trim();
  var age            = document.getElementById("age").value.trim();
  var membershipType = document.getElementById("membershipType").value;
  var fitnessGoals   = document.getElementById("fitnessGoals").value.trim();
  var emergency      = document.getElementById("emergencyContact").value.trim();
  var hearAboutUs    = document.getElementById("hearAboutUs").value;
  var cardNumber     = document.getElementById("cardNumber").value.trim();

  // Basic Requirement: All fields filled [cite: 125]
  if (fullName === "") errors.push("Full Name is required.");
  if (membershipType === "") errors.push("Please select a Membership Type.");
  if (fitnessGoals === "") errors.push("Please describe your Fitness Goals.");
  if (emergency === "") errors.push("Emergency Contact is required.");
  if (hearAboutUs === "") errors.push("Please tell us how you heard about us.");
  if (cardNumber === "") errors.push("Card Number is required.");

  // Email Validation [cite: 126]
  if (email === "") {
    errors.push("Email is required.");
  } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {
    errors.push("Email must be in a valid format (e.g., name@email.com).");
  }

  // Phone Validation (Proper Numbering Pattern) 
  var phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
  if (phone === "") {
    errors.push("Phone Number is required.");
  } else if (!phoneRegex.test(phone)) {
    errors.push("Phone Number must be a valid 10-digit format.");
  }

  // Age Validation [cite: 128]
  var ageNum = parseInt(age);
  if (age === "" || isNaN(ageNum) || ageNum < 16 || ageNum > 100) {
    errors.push("Age must be a number between 16 and 100.");
  }

  var errorBox   = document.getElementById("error-box");
  var successBox = document.getElementById("success-box");

  if (errors.length > 0) {
    var list = "<strong>Please fix the following:</strong><ul>";
    for (var i = 0; i < errors.length; i++) { // Loop requirement [cite: 136]
      list += "<li>" + errors[i] + "</li>";
    }
    list += "</ul>";
    errorBox.innerHTML = list;
    errorBox.style.display = "block";
    successBox.style.display = "none";
  } else {
    errorBox.style.display = "none";
    successBox.style.display = "block";
    document.getElementById("reg-form").reset(); // Optional cleanup
  }
}

/* ======================================
   EVENTS PAGE - Countdown Clock [cite: 144]
   ====================================== */
function updateCountdown() {
  var target = new Date("June 1, 2026 00:00:00");
  var now    = new Date();
  var diff   = target - now;

  if (diff <= 0) return;

  var d = Math.floor(diff / (1000 * 60 * 60 * 24));
  var h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  var m = Math.floor((diff / 1000 / 60) % 60);
  var s = Math.floor((diff / 1000) % 60);

  document.getElementById("cd-days").textContent    = d.toString().padStart(2, '0');
  document.getElementById("cd-hours").textContent   = h.toString().padStart(2, '0');
  document.getElementById("cd-minutes").textContent = m.toString().padStart(2, '0');
  document.getElementById("cd-seconds").textContent = s.toString().padStart(2, '0');
}

/* ======================================
   EVENTS PAGE - Calendar [cite: 143]
   ====================================== */
var calMonth = new Date().getMonth();
var calYear  = new Date().getFullYear();
var monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

var gymEvents = [
  { month: 4, year: 2026, day: 10, events: ["9:00 AM - HIIT Boot Camp", "6:00 PM - Yoga Flow"] },
  { month: 5, year: 2026, day: 1,  events: ["ALL DAY - Summer Sale Begins!"] }
];

function renderCalendar() {
  var grid = document.getElementById("calGrid");
  var heading = document.getElementById("calMonthYear");
  if (!grid) return;

  heading.textContent = monthNames[calMonth] + " " + calYear;
  grid.innerHTML = "";

  var firstDay = new Date(calYear, calMonth, 1).getDay();
  var daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  for (var e = 0; e < firstDay; e++) {
    var blank = document.createElement("div");
    blank.className = "cal-day empty";
    grid.appendChild(blank);
  }

  for (var d = 1; d <= daysInMonth; d++) {
    var cell = document.createElement("div");
    cell.className = "cal-day";
    cell.textContent = d;

    // Fixed: Matching ID "eventDetail" in creativity.html
    gymEvents.forEach(function(ev) {
      if (ev.month === calMonth && ev.year === calYear && ev.day === d) {
        cell.className += " has-event";
        cell.onclick = function() {
          var detailBox = document.getElementById("eventDetail");
          var title = document.getElementById("eventDetailTitle");
          var list = document.getElementById("eventDetailList");
          title.textContent = monthNames[calMonth] + " " + d;
          list.innerHTML = ev.events.map(item => `<li>${item}</li>`).join("");
          detailBox.style.display = "block";
        };
      }
    });
    grid.appendChild(cell);
  }
}

function changeMonth(dir) {
  calMonth += dir;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  else if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendar();
}

window.onload = function() {
  if (document.getElementById("cd-days")) {
    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
  if (document.getElementById("calGrid")) {
    renderCalendar();
  }
};