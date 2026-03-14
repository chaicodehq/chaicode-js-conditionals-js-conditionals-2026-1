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

  const sizes = ["small", "medium", "large"]
  if (typeof size != "string" || !sizes.includes(size)) {
    return -1;
  }

  const coffeeTypes = ["regular", "latte", "cappuccino", "mocha"]
  if (typeof type != "string" || !coffeeTypes.includes(type)) {
    return -1;
  }

  //if(extras != null )
  // if (extras != "null" && ((extras.whippedCream != "null" && typeof extras.whippedCream != "boolean") || (extras.extraShot != "null" && typeof extras.extraShot != "boolean"))) {
  //   return -1;
  // }
  // if (extras != "null" && ((extras.extraShot != "null" && typeof extras.extraShot != "boolean"))) {
  //   return -1;
  // }

  // if(extras != "null" &&( (extras.whippedCream != "null" && typeof extras.whippedCream != "boolean" ) ||(extras.extraShot != "null" && typeof extras.extraShot != "boolean" ))){
  //   return -1;
  // }
  
  var finalPrice = 0;
  if (size == "small") {
    finalPrice = finalPrice + 3
  } else if (size == "medium") {
    finalPrice = finalPrice + 4
  } else {
    finalPrice = finalPrice + 5
  }

  if (type =="regular") {
    finalPrice =  finalPrice
  }else if(type== "latte"){
    finalPrice = finalPrice + 1
  }else if(type == "cappuccino"){
    finalPrice = finalPrice + 1.5
  }else{
    finalPrice = finalPrice + 2
  }

  if(extras.whippedCream == true){
    finalPrice = finalPrice + 0.5
  }

  if(extras.extraShot == true){
    finalPrice = finalPrice + 0.75
  }

  return finalPrice

}
calculateCoffeePrice("small", "latte", {whippedCream: true, extraShot: true});
