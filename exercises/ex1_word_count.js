const fs = require('fs').promises;
const path = require('path');

async function countWords(inputPath, outputPath) {
  try {
    const text = await fs.readFile(inputPath, 'utf8');
    const words = text.trim().length ? text.trim().split(/\s+/) : [];
    const count = words.length;
    await fs.writeFile(outputPath, String(count), 'utf8');
    console.log(`Wrote word count (${count}) to ${outputPath}`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  const input = path.join(__dirname, 'sample.txt');
  const output = path.join(__dirname, 'word_count.txt');
  countWords(input, output);
}

module.exports = { countWords };
