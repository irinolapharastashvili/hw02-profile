// profile.js - my profile card
const firstName = "Irina";
const city = "Tbilisi";
const hobby = "Reading"; 
let age = 21;
let sessionsDone = 1;
let isStudent = true;

// one more seasion finished, so the let variable changes
sessionsDone = sessionsDone + 1

console.log(`Hi, I am ${firstName}.`);
console.log(`I live in ${city} and I am ${age} years old.`);
console.log(`My hobby is ${hobby}.`);
console.log(`I have finished ${sessionsDone} sessions.`);


console.log(`firstName is a ${typeof firstName}`);
console.log(`age is a ${typeof age}`);
console.log(`isStudent is a ${typeof isStudent}`);
