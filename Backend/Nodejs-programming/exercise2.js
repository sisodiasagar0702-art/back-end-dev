const { capitalize, reverse, countVowels } = require('./stringUtils');

const testString = 'hello world';

console.log('Original:', testString);
console.log('Capitalized:', capitalize(testString));
console.log('Reversed:', reverse(testString));
console.log('Vowel count:', countVowels(testString));