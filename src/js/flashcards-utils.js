import { shuffle } from "./utils.js";

/**
 * Generates distractors by pulling random definitions from other cards
 * @param {string} correctAnswer - The correct answer to generate distractors against.
 * @param {Array<string>} otherDefinitions - Array of existing definition strings to draw from. If empty or undefined, will use all other answers available in the quiz object.
 * @param {number} numDistractors - The number of distractor options to generate (default is 3). Cannot be higher than total unique definitions minus one.
 * @returns {Array<string>} An array containing distractors plus the correct answer
 */
export function randomDistractors(correctAnswer, otherDefinitions = [], numDistractors = 3) {
  if (!correctAnswer) {
    throw new Error("A correct answer is required");
  }

  // remove correct answer and duplicate defs
  const uniqueWrongAnswers = [...new Set(otherDefinitions)].filter(
    def => def && def !== correctAnswer
  );

  console.log(uniqueWrongAnswers);

  if (uniqueWrongAnswers.length < numDistractors) {
    throw new Error(`Not enough unique definitions to output ${numDistractors} distractors (recieved ${uniqueWrongAnswers.length})`);
  }

  const choices = shuffle(uniqueWrongAnswers).slice(0, numDistractors);
  choices.push(correctAnswer);

  return shuffle(choices);
}

/**
 * Generates a practice quiz with distractors
 * @param {Object.<string, string>} questions - Map of { term: definition }
 * @param {Object} config
 * @returns {Object} An array of objects, each containing a question and its options
 */
export function generatePracticeQuiz(questions, config = {}) {
  const defaultConfig = {
    numAnswers: 4,
    algorithm: "random"
  };

  const { numAnswers, algorithm } = { ...defaultConfig, ...config };
  const otherDefs = Object.values(questions);
  console.log(otherDefs);
  const quiz = [];

  for (const [term, correct] of Object.entries(questions)) {
    const distractors = randomDistractors(correct, otherDefs, numAnswers - 1);

    const options = distractors.map((d) => ({
      text: d,
      correct: d === correct
    }));

    quiz.push({
      text: term,
      options
    });
  }

  return quiz;
}