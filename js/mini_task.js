"use strict";

const prices = [19999, 50, 100_000, 7];

for (let price of prices) {
  let priceUAH = Math.floor(price / 100);
  let coinsUAH = price % 100;

  console.log(`Ціна товару: ${priceUAH} грн ${coinsUAH} коп.`);
}
