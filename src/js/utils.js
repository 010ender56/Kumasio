/**
 * Shuffles an array using the Fisher-Yates algorithm.
 * @param {Array} array - The array to shuffle.
 * @returns {Array} A new shuffled array.
 */
export function shuffle(array) {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Capitalizes the first word, or optionally, all words
 * @param {String} str - String to capitalize.
 * @returns {String} Capitalized string.
 */
export function capitalize(str, allWords = false) {
  if (!str) return "";
  if (!allWords) return str.charAt(0).toUpperCase() + str.slice(1);
  return str.split(" ").map(word => capitalize(word)).join(" ");
}

/**
 * Converts a string to a slug.
 * @param {String} str - String to convert.
 * @returns {String} Slugified string.
 */
export function slug(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Calculates the Levenshtein distance between two strings.
 * Useful for fuzzy string matching.
 * @param {string} a - First string.
 * @param {string} b - Second string.
 * @returns {number} The distance between the strings.
 */
export function distance(a, b) {
  if (!a || !b) return (a || "").length + (b || "").length;
  const matrix = [];
  for (let i = 0; i <= b.length; i++) matrix[i] = [i];
  for (let j = 0; j <= a.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= b.length; i++) {
    for (let j = 1; j <= a.length; j++) {
      if (b.charAt(i - 1) === a.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }
  return matrix[b.length][a.length];
}

/**
 * Helper to pluralize words based on count.
 * @param {number} count - The number of items.
 * @param {string} word - The singular form of the word.
 * @returns {string} The formatted plural/singular string.
 */
export function pluralHelper(count, word) {
  return `${count} ${count === 1 ? word : word + 's'}`;
}

/**
 * Converts a file to a base64 string.
 * @param {File} file - The file object.
 * @returns {Promise<string>} A promise that resolves to the base64 string.
 */
export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

/**
 * Calculates the human readable time difference between two timestamps.
 * @param {number} subtractBy - The timestamp to subtract from the current time.
 * @param {number} timestamp - The current timestamp. Defaults to Date.now().
 * @returns {Object} An object containing the time difference in seconds, minutes, hours, days, weeks, months, years, and the largest unit.
 */
export function getHumanReadableTimeDifference(subtractBy, timestamp = Date.now()) {
  const diff = timestamp - subtractBy;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  const units = [
    { name: "year", value: years },
    { name: "month", value: months },
    { name: "week", value: weeks },
    { name: "day", value: days },
    { name: "hour", value: hours },
    { name: "minute", value: minutes },
    { name: "second", value: seconds },
  ];

  const largestUnit = units.find((u) => u.value >= 1) ?? units.at(-1);

  const generalUnit = {
    value: largestUnit.value,
    name: largestUnit.name
  };

  return {
    seconds,
    minutes,
    hours,
    days,
    weeks,
    months,
    years,
    generalUnit
  }
}

/**
 * Checks if a string is composed of just whitespace.
 * @param {string} str - The string to check.
 * @param {string} [message] - Optional string to return if the function evaluates to true.
 * @returns {boolean} True if the string is whitespace only, false otherwise.
*/
export function whitespaceOnly(str, message) {
  const result = str == null || str.trim().length === 0;
  return (message && result) ? message : result;
}