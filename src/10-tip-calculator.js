/**
 * 🍽️ TipEasy - Restaurant Tip Calculator
 *
 * You're building TipEasy, an app that helps diners calculate the right
 * tip based on how they'd rate their dining experience. No more awkward
 * mental math at the table!
 *
 * Service Rating → Tip Percentage:
 *   - 1 (terrible)  → 5%
 *   - 2 (poor)      → 10%
 *   - 3 (okay)      → 15%
 *   - 4 (good)      → 20%
 *   - 5 (excellent) → 25%
 *
 * Return an object with:
 *   - tipPercentage: the percentage as a number (e.g., 15)
 *   - tipAmount: the calculated tip rounded to 2 decimal places
 *   - totalAmount: bill + tip rounded to 2 decimal places
 *
 * Rules:
 *   - If billAmount is 0 or negative, return null
 *   - If serviceRating is not an integer from 1 to 5, return null
 *
 * Example:
 *   calculateTip(50, 4)
 *   → { tipPercentage: 20, tipAmount: 10.00, totalAmount: 60.00 }
 *
 * @param {number} billAmount - The bill amount in dollars
 * @param {number} serviceRating - Service rating from 1 to 5
 * @returns {{ tipPercentage: number, tipAmount: number, totalAmount: number } | null}
 */
export function calculateTip(billAmount, serviceRating) {

  if (isNaN(billAmount) || billAmount <= 0) {
    return null;
  }

  if (isNaN(serviceRating) || (serviceRating < 1 || serviceRating > 5 || !Number.isInteger(serviceRating))) {
    return null;
  }


  let tipPercentage=0;
  let tip=0;

  if (serviceRating == 1) {
    tipPercentage = 5;
    tip = 0.05 * billAmount
  } else if (serviceRating === 2) {
    tipPercentage = 10;
    tip = 0.1 * billAmount
  } else if (serviceRating === 3) {
    tipPercentage = 15
    tip = 0.15 * billAmount
  } else if (serviceRating === 4) {
    tipPercentage = 20
    tip = 0.2 * billAmount
  } else {
    tipPercentage = 25
    tip = .25 * billAmount
  }
  

  return { tipPercentage: tipPercentage, tipAmount: tip, totalAmount: tip+billAmount } 
}

