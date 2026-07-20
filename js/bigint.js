"use strict";

// 3.1. Створення

const bigInt1 = 1234567890123456789012345678901234567890n;
const bigInt2 = BigInt("1234567890123456789012345678901234567890");

console.log("BigInt через n:", bigInt1);
console.log("typeof bigInt1:", typeof bigInt1);

console.log("BigInt через BigInt():", bigInt2);
console.log("typeof bigInt2:", typeof bigInt2);

// 3.2. Повторення межі Number, але з BigInt

const maxSafeBigInt = BigInt(Number.MAX_SAFE_INTEGER);

console.log("BigInt(MAX_SAFE_INTEGER):", maxSafeBigInt);
console.log("MAX_SAFE_INTEGER + 1n:", maxSafeBigInt + 1n);
console.log("MAX_SAFE_INTEGER + 2n:", maxSafeBigInt + 2n);
console.log("MAX_SAFE_INTEGER + 3n:", maxSafeBigInt + 3n);
console.log("MAX_SAFE_INTEGER + 4n:", maxSafeBigInt + 4n);
console.log("MAX_SAFE_INTEGER + 5n:", maxSafeBigInt + 5n);

// Висновок:
// На відміну від Number, BigInt точно представляє великі цілі числа
// Усі значення відрізняються одне від одного, точність не втрачається

// 3.3. Порівняння BigInt і Number

const a = 10n;
const b = 10;

console.log("a === b:", a === b);
console.log("a == b:", a == b);
console.log("typeof a:", typeof a);
console.log("typeof b:", typeof b);

// Висновок:
// === повертає false, тому що BigInt і Number різні типи
// == повертає true, тому що при нестрогому порівнянні порівнюються значення, а вони однакові (10)

// 3.4. Змішування типів

// console.log(10n + 5);

// Помилка:
// TypeError: Cannot mix BigInt and other types
// BigInt і Number не можна використовувати разом
// в арифметичних операціях без явного перетворення типів
