/* =========================================================
   MedBook - data.js
   Sample data for the front end.
 
   From week 17 this comes from MySQL instead. The SHAPE
   stays identical, which is why it is worth getting right.
   ========================================================= */
 
'use strict';
 
const CLINICIANS = [
  { id: 1, name: 'Dr Amara Patel',     role: 'GP',
    specialisms: ['Diabetes', 'Respiratory'],
    acceptingNew: true },
  { id: 2, name: 'Dr Tom Whitfield',   role: 'GP',
    specialisms: ['Cardiology', 'Minor surgery'],
    acceptingNew: false },
  { id: 3, name: 'Sister Jane Okafor', role: 'Practice Nurse',
    specialisms: ['Vaccinations', 'Wound care'],
    acceptingNew: true },
  { id: 4, name: 'Mark Ellis',         role: 'Phlebotomist',
    specialisms: ['Blood tests'],
    acceptingNew: true },
  { id: 5, name: 'Murk Eis',         role: 'Phlebotomist',
    specialisms: ['Blood tests'],
    acceptingNew: true },
  { id: 6, name: 'Seb Euss',         role: 'Phlebotomist',
    specialisms: ['Blood tests'],
    acceptingNew: true }
];  

const APPOINTMENT_TYPES = [
  { code: 'gp',     label: 'GP appointment',        minutes: 10 },
  { code: 'nurse',  label: 'Nurse clinic',          minutes: 20 },
  { code: 'bloods', label: 'Blood test',            minutes: 5  },
  { code: 'phone',  label: 'Telephone consultation', minutes: 10 }
];
