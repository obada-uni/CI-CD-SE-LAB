// Usage: node index.js 90 85 77
const { average, letter } = require('./src/grades');

const scores = process.argv.slice(2).map(Number);
const avg = average(scores);
console.log(`Average: ${avg}  Grade: ${letter(avg)}`);
