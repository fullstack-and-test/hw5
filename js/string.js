"use strict";

// 4.1. Три види лапок

const str1 = "Привіт, JavaScript!";
const str2 = "Привіт, JavaScript!";
const str3 = `Привіт, JavaScript!`;

console.log(str1);
console.log(str2);
console.log(str3);

// 4.2. Лапки в лапках

// Eкранування і подвійні лапки
const quote1 = "Він сказав: \"Це — 'звичайна' помилка\".";
console.log(quote1);

// Eкранування і одинарні лапки
const quote2 = "Він сказав: \"Це — 'звичайна' помилка\".";
console.log(quote2);

// Шаблонні літерали (backticks) зворотні лапки
const quote3 = `Він сказав: "Це — 'звичайна' помилка".`;
console.log(quote3);

// Шаблонні літерали зручніші, тому що не потрібно екранувати лапки, і рядок легше читати.

/*
4.3. Шаблонні літерали з даними
*/

const name = "Mary";
const age = 99;
const city = "Kyiv";

const info = `Привіт! Мене звати ${name}, мені ${age} років, живу у ${city}. Мій вік у місяцях: ${age * 12}.`;

console.log(info);

// 4.4. Довжина і символи

console.log("Довжина рядка:", info.length);
console.log("Перший символ:", info[0]);
console.log("П'ятий символ:", info[4]);
console.log("Останній символ:", info[info.length - 1]);

// 4.5. Незмінність рядків

const greeting = "Hello";

greeting[0] = "J";

console.log(greeting);

// Очікувалось, що рядок зміниться на "Jello", але результат залишився "Hello".
// Помилки не виникло, тому що рядки в js є immutable (незмінними)
// Неможливо змінити окремий символ рядка через індекс
// В консолі браузера все ж є Uncaught TypeError: Cannot assign to read only property '0' of string 'Hello'
