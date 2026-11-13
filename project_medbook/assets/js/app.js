/* =========================================================
   MedBook - Northfield Surgery
   app.js - site-wide behaviour
 
   Week 6:  surgery details, opening status
   =========================================================  */
 
'use strict';
 
// ---------------------------------------------------------
// Surgery details
// ---------------------------------------------------------
 
const SURGERY_NAME  = 'Northfield Surgery';
const SURGERY_PHONE = '01752 000000';
const OPENING_HOUR  = 8;      // 24-hour clock
const CLOSING_HOUR  = 18.5;   // 6:30pm

const NOW = new Date() // holding today's date: const now = new Date();
const CURRENT_HOUR = NOW.getHours() // holding the current hour, from NOW.getHours().
const HOURS_OPENED = CLOSING_HOUR - OPENING_HOUR //holding the number of hours the surgery is open each weekday (calculate it from OPENING_HOUR and CLOSING_HOUR — do not type 10.5).
const ISWEEKDAY = isWeekday(NOW) // a boolean. now.getDay() returns 0 for Sunday and 6 for Saturday.
const ISWITHINHOURS = isWithinOpeningHours(NOW) // a boolean, true if currentHour is at or after opening and before closing.
const ISOPEN = ISWITHINHOURS && ISWEEKDAY // true only if it is within hours and not the weekend.

const bookedSlots = ['09:30', '11:00', '14:00'];

function isSlotBooked(slot, booked) {
   if (booked.includes(slot)) {
      return true
   }
   else {
      return false
   }
}

function countFreeSlots(allSlots, booked) {
   let count=0;
   for (let i=0; i < allSlots.length; i++ ) {
      if (booked.includes(allSlots[i])) {

      }
      else {
         count++
      }
   }
   return count
}

// returns true if the day is a weekday
function isWeekday(date) {
   let day = date.getDay()
   return day > 0 && day < 6
}

// returns true if the current hour is within opening hours
function isWithinOpeningHours(hour) {
   return hour >= OPENING_HOUR && hour <= CLOSING_HOUR 
}

// returns true if the surgery is currently open
function isSurgeryOpen(date) {
   return isWithinOpeningHours(date.getHours()) && isWeekday(date)
}

// returns the formated string from an int hour
function formatHour (hour) {
   return String(Math.floor(hour)).padStart(2,'0').concat(':').concat((hour % 1) * 60).padEnd(5,'0')
}

// returns the formated string status from a date
function getStatusMessage (date) {
   return isWeekday(date) && isWithinOpeningHours(date.getHours())? `Northfield Surgery is open now. Call 01752 000000.` : `Northfield Surgery is closed. We open at ${(formatHour(OPENING_HOUR))}.`;;
}

// returns an array of formated hours
function generateSlots(startHour, endHour, minutesEach) {
  const slots = [];
  const step = minutesEach / 60;
 
  for (let hour = startHour; hour < endHour; hour += step) {
    slots.push(formatHour(hour));
  }
 
  return slots;
}

let allSlots = generateSlots(9, 12, 30)
let slotCount = countFreeSlots(allSlots, bookedSlots)
console.log(`${slotCount} ${slotCount===1 ? 'slot remaining':'slots remaining'}`)


/* 
const typedCount = '3';
console.log(typedCount + 1) = '31'
console.log(Number(typedCount) + 1) = 4
console.log(typeof typedCount) = string
console.log(typeof Number(typedCount)) = number

we need to be carefull because the errors produced by this are logic errors
*/