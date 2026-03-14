/**
 * 🔒 SecureApp Password Checker
 *
 * You're building the signup page for SecureApp, a new productivity tool.
 * The product manager wants a password strength meter that gives users
 * real-time feedback as they type their password.
 *
 * The checker evaluates 5 criteria:
 *   1. At least 8 characters long
 *   2. Contains at least one uppercase letter (A-Z)
 *   3. Contains at least one lowercase letter (a-z)
 *   4. Contains at least one number (0-9)
 *   5. Contains at least one special character (!@#$%^&*()_+-=[]{}|;:,.<>?)
 *
 * Strength levels based on how many criteria are met:
 *   - 0–1 criteria → "weak"
 *   - 2–3 criteria → "medium"
 *   - 4 criteria   → "strong"
 *   - All 5        → "very strong"
 *
 * Rules:
 *   - Empty string → "weak"
 *   - Non-string input → "weak"
 *
 * @param {string} password - The password to evaluate
 * @returns {string} "weak", "medium", "strong", or "very strong"
 */
export function checkPasswordStrength(password) {
  if (password == null)
    return "weak";

if (password != null && typeof password == "number") {
  return "weak"
}

if (password != null && typeof password != "string") {
  return -1;
}

let allowedSpecialChar ="!@#$%^&*()_+-=[]{}|;:,.<>?"
allowedSpecialChar = allowedSpecialChar.split("")

const str = password;
const arrSplit = str.split("")
let score = 0;
if (arrSplit.length >= 8) {
  score++;
}

if (arrSplit.some(char => char >= "A" && char <= "Z")) {
  score++;
}
if (arrSplit.some(char => char >= "a" && char <= "z")) {
  score++;
}

if (arrSplit.some(char => /[0-9]/.test(char))) {
  score++;
}
if (arrSplit.some(char => allowedSpecialChar.includes(char))) {
  score++;
}

if (score == 0 || score == 1) {
  return "weak"
} else if (score == 2 || score == 3) {
  return "medium"
} else if (score == 4) {
  return "strong"
} else if (score == 5) {
  return "very strong"
}

}
