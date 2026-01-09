const path = require('path');
const fs = require('fs');

function loadFaq() {
  try {
    const full = path.join(__dirname, '..', 'data', 'faq.json');
    if (!fs.existsSync(full)) return [];
    const raw = fs.readFileSync(full, 'utf8');
    return JSON.parse(raw || '[]');
  } catch {
    return [];
  }
}

function answerQuestion({ question }) {
  const q = (question || '').toLowerCase();
  const faqs = loadFaq();
  const match = faqs.find(f => q && f.question.toLowerCase().includes(q));
  if (match) {
    return { answer: match.answer, matchedQuestion: match.question };
  }
  return { answer: 'No matching FAQ found. Please contact support.', matchedQuestion: null };
}

module.exports = { answerQuestion };
