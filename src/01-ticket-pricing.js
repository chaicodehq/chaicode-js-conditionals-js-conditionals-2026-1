/**
 * 🎬 The Starlight Cinema
 *
 * You've just been hired at Starlight Cinema! Your first task is to build
 * the automated ticket pricing system. The manager hands you a sticky note
 * with the pricing rules scribbled on it:
 *
 * Age Groups:
 *   - Children (0–12): $8
 *   - Teens (13–17): $12
 *   - Adults (18–59): $15
 *   - Seniors (60+): $10
 *
 * Weekend Surcharge:
 *   - Add $3 on weekends (when isWeekend is true)
 *
 * Rules:
 *   - If age is negative or not a number, return -1
 *   - isWeekend is a boolean
 *
 * @param {number} age - The customer's age
 * @param {boolean} isWeekend - Whether it's a weekend
 * @returns {number} The ticket price, or -1 for invalid input
 */
export function getTicketPrice(age, isWeekend) {
  // Your code here
  let weekendPrice = 0;
  if (Boolean(isWeekend)) {
    weekendPrice = 3;
  }
  Number(age)

  if (age < 0 || age === NaN) {
    return -1
  } else {
    const Children = age >= 0 && age <= 12;
    const Teens = !Children && age <= 17;
    const Adults = !Teens && age <= 59;
    const Senior = age => 60;

    if (Children) {
      return 8 + weekendPrice
    } else if (Teens) {
      return 12 + weekendPrice
    } else if (Adults) {
      return 15 + weekendPrice
    } else if (Senior) {
      return 10 + weekendPrice
    } else {
      return -1
    }
  }


}





