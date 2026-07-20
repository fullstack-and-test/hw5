"use strict";

// 2.1. Різні числа

console.log("ціле додатне: ", 42);

console.log("ціле від'ємне: ", -15);

console.log("число з плаваючою крапкою: ", 3.14159);

console.log("дуже велике число, записане через e: ", 5e9);

console.log("дуже мале число, записане через e-: ", 7.5e-8);

console.log("велике число з роздільником _: ", 1_000_000_000);

// 2.2. Особливі значення

console.log("Infinity через ділення на нуль:", 1 / 0);

console.log("-Infinity:", -1 / 0);

console.log("NaN:", "text" * 5);

// 2.3. Пастка з плаваючою крапкою

// Expected: 0.3
// Actual: 0.30000000000000004
// Це пов'язано з тим, що десяткові дроби в js
// зберігаються у двійковому форматі, тому виникає невелика похибка

console.log("0.1 + 0.2 =", 0.1 + 0.2);

// 2.4. Межа Number

const maxSafe = Number.MAX_SAFE_INTEGER;

console.log("Number.MAX_SAFE_INTEGER:", maxSafe);
console.log("MAX_SAFE_INTEGER + 1:", maxSafe + 1);
console.log("MAX_SAFE_INTEGER + 2:", maxSafe + 2);
console.log("MAX_SAFE_INTEGER + 3:", maxSafe + 3);
console.log("MAX_SAFE_INTEGER + 4:", maxSafe + 4);
console.log("MAX_SAFE_INTEGER + 5:", maxSafe + 5);

// Висновок:
// Number.MAX_SAFE_INTEGER - це найбільше ціле число,
// яке js може точно представити.
// Після цієї межі деякі сусідні числа перестають відрізнятися через обмежену точність типу Number

// 2.5. NaN - вірус

const notANumber = NaN;

console.log("NaN + 10:", notANumber + 10);
console.log("NaN - 5:", notANumber - 5);
console.log("NaN * 2:", notANumber * 2);
console.log("NaN / 3:", notANumber / 3);

// Висновок:
// Усі операції з NaN також повертають NaN.
// NaN називають `вірусом`, бо він поширюється на результат будь-яких арифметичних обчислень.
