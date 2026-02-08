/**
 * ☕ Bean & Brew Cafe
 *
 * Bean & Brew, the cozy neighborhood cafe, wants to go digital! They
 * need a system that calculates the total price of a coffee order.
 * Here's their menu:
 *
 * Base price by size:
 *   - "small"  → $3.00
 *   - "medium" → $4.00
 *   - "large"  → $5.00
 *
 * Add-on for coffee type:
 *   - "regular"    → +$0.00
 *   - "latte"      → +$1.00
 *   - "cappuccino" → +$1.50
 *   - "mocha"      → +$2.00
 *
 * Optional extras:
 *   - whippedCream → +$0.50 (if true)
 *   - extraShot    → +$0.75 (if true)
 *
 * Rules:
 *   - If size is not "small", "medium", or "large", return -1
 *   - If type is not "regular", "latte", "cappuccino", or "mocha", return -1
 *   - Return the total price rounded to 2 decimal places
 *
 * @param {string} size - "small", "medium", or "large"
 * @param {string} type - "regular", "latte", "cappuccino", or "mocha"
 * @param {{ whippedCream?: boolean, extraShot?: boolean }} extras - Optional extras
 * @returns {number} Total price or -1 for invalid input
 */
export function calculateCoffeePrice(size, type, extras = {}) {

  let sizePrice = 0;
  if (!["small", "medium", "large"].includes(size)) {
    return -1;
  }

  if (!["regular", "latte", "cappuccino", "mocha"].includes(type)) {
    return -1;
  } 

  if (size === "small") {
    sizePrice = 3.00;
  } else if (size === "medium") {
    sizePrice = 4.00;
  } else if (size === "large") {
    sizePrice = 5.00;
  }

  if(type === "regular") {
    sizePrice += 0.00;
  } else if(type === "latte") {
    sizePrice += 1.00;
  } else if(type === "cappuccino") {
    sizePrice += 1.50;
  } else if(type === "mocha") {
    sizePrice += 2.00;
  }

  if (extras.whippedCream) {
    sizePrice += 0.50;
  }

  if (extras.extraShot) {
    sizePrice += 0.75;
  }

  return Math.round(sizePrice * 100) / 100;
}