// grades.js: small functions that are easy to test

function average(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    throw new Error('scores must be a non-empty array');
  }
  const sum = scores.reduce((total, s) => total + s, 0);
  return Math.round((sum / scores.length) * 100) / 100;
}

function letter(avg) {
  if (avg < 0 || avg > 100) throw new RangeError('avg must be 0-100');
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}

// export for Node.js (in the browser the functions are global)
if (typeof module !== 'undefined') module.exports = { average, letter };
