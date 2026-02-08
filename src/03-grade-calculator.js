/**
 * 📝 Ms. Parker's Report Cards
 *
 * Ms. Parker teaches 8th-grade science and needs help converting
 * percentage scores into letter grades for report cards. She also
 * rewards students who earned extra credit by adding 5 bonus points
 * to their score — but the final score can never go above 100.
 *
 * Grading Scale:
 *   - 90–100 → "A"
 *   - 80–89  → "B"
 *   - 70–79  → "C"
 *   - 60–69  → "D"
 *   - 0–59   → "F"
 *
 * Rules:
 *   - Check validity FIRST: if the original score is less than 0
 *     or greater than 100, return "INVALID"
 *   - If hasExtraCredit is true, add 5 points AFTER validation
 *     (cap the result at 100)
 *   - Then determine the letter grade from the adjusted score
 *
 * @param {number} score - The student's percentage score (0-100)
 * @param {boolean} hasExtraCredit - Whether the student has extra credit
 * @returns {string} The letter grade or "INVALID"
 */
export function calculateGrade(score, hasExtraCredit) {
  // Your code here
  const cridit = 5;

  if (score < 0 || score > 100) {
    return "INVALID"
  } else {

    let input = score;
    if (hasExtraCredit) {
      input = input + cridit;
      if (input > 100) {
        input = 100;
      }
    }


    const Grad_F = input >= 0 && input <= 59;
    const Grad_D = !Grad_F && input <= 69;
    const Grad_C = !Grad_D && input <= 79;
    const Grad_B = !Grad_C && input <= 89;
    const Grad_A = !Grad_B && input <= 100

    if (Grad_F) {
      return "F"
    } else if (Grad_D) {
      return "D"
    } else if (Grad_C) {
      return "C"
    } else if (Grad_B) {
      return "B"
    } else if (Grad_A) {
      return "A"
    } else {
      return "INVALID"
    }

  }


}
