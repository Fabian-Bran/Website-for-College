
/* =========================================================
   MedBook - Northfield Surgery
   app.js - site-wide behaviour

   Week 6: surgery details, opening status
   ========================================================= */

'use strict';

// ---------------------------------------------------------
// Surgery details
// ---------------------------------------------------------

/* global CLINICIANS, APPOINTMENT_TYPES */

const SURGERY_NAME = 'Northfield Surgery';
const SURGERY_PHONE = '01752 000000';
const OPENING_HOUR = 8;       // 24-hour clock
const CLOSING_HOUR = 18.5;    // 6:30pm

const NOW = new Date();
const CURRENT_HOUR = NOW.getHours();
const HOURS_OPENED = CLOSING_HOUR - OPENING_HOUR;

const ISWEEKDAY = isWeekday(NOW);
const ISWITHINHOURS = isWithinOpeningHours(NOW);
const ISOPEN = ISWITHINHOURS && ISWEEKDAY;

const bookedSlots = ['09:30', '11:00', '14:00'];

// ---------------------------------------------------------
// Booking draft storage
// ---------------------------------------------------------

function saveDraft(data) {
  try {
    localStorage.setItem('medbook:bookingDraft', JSON.stringify(data));
    return true;
  } catch (error) {
    console.warn('Could not save draft:', error.message);
    return false;
  }
}

function loadDraft() {
  try {
    const raw = localStorage.getItem('medbook:bookingDraft');
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.warn('Could not read draft:', error.message);
    return null;
  }
}

function clearDraft() {
  try {
    localStorage.removeItem('medbook:bookingDraft');
  } catch (error) {
    console.warn('Could not clear draft:', error.message);
  }
}

// ---------------------------------------------------------
// Appointment slots
// ---------------------------------------------------------

function isSlotBooked(slot, booked) {
  return booked.includes(slot);
}

function countFreeSlots(allSlots, booked) {
  let count = 0;

  for (let i = 0; i < allSlots.length; i++) {
    if (!booked.includes(allSlots[i])) {
      count++;
    }
  }

  return count;
}

// ---------------------------------------------------------
// Opening hours
// ---------------------------------------------------------

// Returns true if the day is a weekday.
function isWeekday(date) {
  const day = date.getDay();
  return day > 0 && day < 6;
}

// Returns true if the current time is within opening hours.
function isWithinOpeningHours(date) {
  const currentTime = date.getHours() + date.getMinutes() / 60;

  return currentTime >= OPENING_HOUR && currentTime < CLOSING_HOUR;
}

// Returns true if the surgery is currently open.
function isSurgeryOpen(date) {
  return isWithinOpeningHours(date) && isWeekday(date);
}

// Returns the formatted string from an integer or decimal hour.
function formatHour(hour) {
  const hours = String(Math.floor(hour)).padStart(2, '0');
  const minutes = String(Math.round((hour % 1) * 60)).padStart(2, '0');

  return `${hours}:${minutes}`;
}

// Returns the formatted opening status message.
function getStatusMessage(date) {
  return isSurgeryOpen(date)
    ? `Northfield Surgery is open now. Call ${SURGERY_PHONE}.`
    : `Northfield Surgery is closed. We open at ${formatHour(OPENING_HOUR)}.`;
}

// ---------------------------------------------------------
// Generate and count appointment slots
// ---------------------------------------------------------

function generateSlots(startHour, endHour, minutesEach) {
  const slots = [];
  const step = minutesEach / 60;

  for (let hour = startHour; hour < endHour; hour += step) {
    const time = formatHour(hour);

    slots.push({
      time: time,
      booked: isSlotBooked(time, bookedSlots)
    });
  }

  return slots;
}

function countavailableSlots(slots) {
  return slots.filter(slot => !slot.booked).length;
}

function nextAvailableSlot(slots) {
  return slots.find(slot => !slot.booked);
}

// ---------------------------------------------------------
// Clinician functions
// ---------------------------------------------------------

function getcliniciansbyrole(role) {
  return CLINICIANS.filter(clinician => clinician.role === role);
}

function getcliniciansbyroleavailable(role) {
  return getcliniciansbyrole(role).filter(clinician => clinician.acceptingNew === true);
}

function findClinicianById(id) {
  return CLINICIANS.find(clinician => clinician.id === id);
}

function getClinicianNames() {
  return CLINICIANS.map(clinician => clinician.name);
}

function getAllSpecialisms() {
  return [...new Set(CLINICIANS.map(clinician => clinician.specialisms).flat())];
}

function getAllRoles() {
  return [...new Set(CLINICIANS.map(clinician => clinician.role).flat())];
}
// ---------------------------------------------------------
// Appointment type functions
// ---------------------------------------------------------

function getTypeByCode(code) {
  return APPOINTMENT_TYPES.find(type => type.code === code);
}

function getDurationFor(code) {
  const type = getTypeByCode(code);
  return type ? type.duration : 0;
}

function countByRole() {
  const count = {};

  CLINICIANS.forEach(clinician => {
    count[clinician.role] = (count[clinician.role] || 0) + 1;
  });

  return count;
}

// ---------------------------------------------------------
// Render clinicians
// ---------------------------------------------------------

/* This function is the heart of week 9. You will write
   the same shape again in week 13 with API data, and in
   week 20 with data from your own PHP endpoint. */

function renderClinicians(clinicians, container) {
  container.innerHTML = '';

  if (clinicians.length === 0) {
    const p = document.createElement('p');
    p.textContent = 'No clinicians match your search.';
    container.append(p);
    return;
  }

  clinicians.forEach(c => {
    const card = document.createElement('article');
    card.className = 'card clinician';
    card.dataset.clinicianId = c.id;

    const name = document.createElement('h3');
    name.textContent = c.name;

    const role = document.createElement('p');
    role.textContent = c.role;

    card.append(name, role);
    container.append(card);
  });
}

// ---------------------------------------------------------
// Create dropdown
// ---------------------------------------------------------

function createDropdown(data, container) {
  container.innerHTML = '';

  const dropdown = document.createElement('select');
  dropdown.id = 'specialism-filter';

  // Add default option
  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = 'All specialisms';

  dropdown.append(defaultOption);

  data.forEach(c => {
    const option = document.createElement('option');

    option.value = c;
    option.textContent = c;

    dropdown.append(option);
  });

  container.append(dropdown);
}

// ---------------------------------------------------------
// Fillter Clinicians
// ---------------------------------------------------------

function filterClinicians() {
  const term = searchInput.value.trim().toLowerCase();

  const dropdown = document.getElementById('specialism-filter');
  const selectedSpecialism = dropdown ? dropdown.value : '';

  const results = CLINICIANS.filter(c => {

    const matchesSearch =
      c.name.toLowerCase().includes(term) ||
      c.specialisms.some(s => s.toLowerCase().includes(term));

    const matchesSpecialism =
      selectedSpecialism === '' ||
      c.specialisms.includes(selectedSpecialism);

    return matchesSearch && matchesSpecialism;
  });

  renderClinicians(results, listContainer);

  if (window.statusbar) {
    window.statusbar.textContent =
      `${results.length} clinician${results.length === 1 ? '' : 's'} found`;
  }
}

// ---------------------------------------------------------
// populate Clinician Select
// ---------------------------------------------------------
  function populateClinicianSelect(container) {
  container.innerHTML = '';
  
  const defaultOption = document.createElement('option');
  defaultOption.value = '';
  defaultOption.textContent = 'No preference';
  container.append(defaultOption);

  const roles = getAllRoles()

  roles.forEach(r => {
    const optgroup = document.createElement('optgroup');
    optgroup.id = r;
    optgroup.label = r;
    
    getcliniciansbyroleavailable(r).forEach(c => {
      const option = document.createElement('option');
      option.value = c.id;
      option.textContent = c.name;
      optgroup.append(option);
    });
    container.append(optgroup);
  });
}

// ---------------------------------------------------------
// populate slots
// ---------------------------------------------------------
  function populateSlots(slots, container) {
  container.innerHTML = '';
  
  slots.forEach(s => {
    const slot = document.createElement('div');
    const input_slot = document.createElement('input');
    const input_slot_label = document.createElement('label');
    
    slot.classList.add('slot');
    input_slot.type = 'radio';
    input_slot.id = s.time;
    input_slot.name = 'time';

    if (s.booked === true) {
      input_slot.required = true;
    }
    else {
      slot.classList.add('slot--booked');
      input_slot.disabled = true;
    }
    
    input_slot_label.classList.add('slot__label');
    input_slot_label.setAttribute("for", s.time)
    input_slot_label.textContent = s.time

    slot.append(input_slot)
    slot.append(input_slot_label)
    

    container.append(slot);
  });
}

// ---------------------------------------------------------
// DOM elements and search
// ---------------------------------------------------------

const searchInput = document.getElementById('search');
const listContainer = document.getElementById('clinician-list');
const filterContainer = document.getElementById('filter-container');

const clinicianDropdownContainer = document.getElementById('clinician');
const slotsContainer = document.getElementById('slots');

// ---------------------------------------------------------
// Create clinicians dropdown
// ---------------------------------------------------------

if (clinicianDropdownContainer) {
  populateClinicianSelect(clinicianDropdownContainer);
}

if (slotsContainer) {
  populateSlots(generateSlots(9, 17, 30),slotsContainer)
}
// ---------------------------------------------------------
// Create specialisms dropdown
// ---------------------------------------------------------

if (filterContainer) {
  createDropdown(getAllSpecialisms(), filterContainer);
}

// ---------------------------------------------------------
// Search and dropdown event listeners
// ---------------------------------------------------------

if (searchInput && listContainer && filterContainer) {
  searchInput.addEventListener('input', filterClinicians);

  filterContainer.addEventListener('change', filterClinicians);
}

// ---------------------------------------------------------
// Initial clinician display
// ---------------------------------------------------------

if (listContainer) {
  renderClinicians(CLINICIANS, listContainer);
}

// ---------------------------------------------------------
// Appointment slot calculations
// ---------------------------------------------------------

const allSlots = generateSlots(9, 12, 30);
const slotCount = countavailableSlots(allSlots);
const slot = nextAvailableSlot(allSlots);

console.log(`${slotCount} ${slotCount === 1 ? 'slot remaining' : 'slots remaining'}`);

console.log(
  `${slot ? 'next available slot: ' + slot.time : 'No slots available'}`
);

// ---------------------------------------------------------
// Save and load booking draft
// ---------------------------------------------------------

const data = {
  type: 'gp',
  duration: getDurationFor('gp'),
  clinician: findClinicianById(1)
};

saveDraft(data);

console.log(loadDraft());

console.log(getAllSpecialisms());
/*
const typedCount = '3';

console.log(typedCount + 1);        // '31'
console.log(Number(typedCount) + 1); // 4
console.log(typeof typedCount);      // string
console.log(typeof Number(typedCount)); // number

We need to be careful because errors produced by this can be logic errors.
*/
