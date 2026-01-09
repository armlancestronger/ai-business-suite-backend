const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// --- Simple logger ---
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}
const logPath = path.join(logsDir, 'app.log');

function logLine(line) {
  const ts = new Date().toISOString();
  fs.appendFile(logPath, `[${ts}] ${line}\n`, () => {});
}

// --- Load JSON helper ---
function loadJSON(relPath, fallback) {
  try {
    const full = path.join(__dirname, 'data', relPath);
    if (!fs.existsSync(full)) return fallback;
    const raw = fs.readFileSync(full, 'utf8');
    return JSON.parse(raw || 'null') || fallback;
  } catch {
    return fallback;
  }
}

// --- Services ---
const ticketsService = require('./services/tickets');
const leadsService = require('./services/leads');
const faqService = require('./services/faq');
const ordersService = require('./services/orders');
const returnsService = require('./services/returns');
const analyticsService = require('./services/analytics');
const contentService = require('./services/content');

// --- Health check ---
app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'ai-business-suite-backend' });
});

// --- Support: create ticket ---
app.post('/api/support', (req, res) => {
  const { message, channel } = req.body || {};
  logLine(`[SUPPORT] channel=${channel || 'ui'} message=${message || ''}`);
  const result = ticketsService.createTicket({ message, channel });
  res.json(result);
});

// --- Sales email ---
app.post('/api/sales-email', (req, res) => {
  const { message, prospect } = req.body || {};
  logLine(`[SALES_EMAIL] prospect=${prospect || ''} message=${message || ''}`);
  const result = leadsService.handleSalesEmail({ message, prospect });
  res.json(result);
});

// --- Sales chat ---
app.post('/api/sales-chat', (req, res) => {
  const { message, prospect } = req.body || {};
  logLine(`[SALES_CHAT] prospect=${prospect || ''} message=${message || ''}`);
  const result = leadsService.handleSalesChat({ message, prospect });
  res.json(result);
});

// --- Marketing ---
app.post('/api/marketing', (req, res) => {
  const { message, channel } = req.body || {};
  logLine(`[MARKETING] channel=${channel || ''} message=${message || ''}`);
  const result = contentService.generateCampaign({ message, channel });
  res.json(result);
});

// --- FAQ lookup ---
app.post('/api/faq', (req, res) => {
  const { question } = req.body || {};
  const result = faqService.answerQuestion({ question });
  res.json(result);
});

// --- Orders / Returns ---
app.post('/api/orders', (req, res) => {
  const { orderId } = req.body || {};
  const result = ordersService.getOrderStatus({ orderId });
  res.json(result);
});

app.post('/api/returns', (req, res) => {
  const { orderId, reason } = req.body || {};
  const result = returnsService.createReturn({ orderId, reason });
  res.json(result);
});

// --- Analytics ---
app.post('/api/analytics', (req, res) => {
  const { metric, range } = req.body || {};
  const result = analyticsService.getMetric({ metric, range });
  res.json(result);
});

// --- Trial signup ---
app.post('/api/trial', (req, res) => {
  const { name, email, company, useCase } = req.body || {};
  logLine(`[TRIAL] name=${name} email=${email} company=${company} useCase=${useCase}`);
  const result = leadsService.createTrialLead({ name, email, company, useCase });
  res.json(result);
});

// --- Brand info ---
app.get('/api/brand', (req, res) => {
  const brand = loadJSON('brand.json', {
    name: 'AI Business Suite',
    tagline: 'Automate support, sales, and marketing.',
    primaryColor: '#2563eb'
  });
  res.json(brand);
});

app.listen(PORT, () => {
  console.log(`AI Business Suite backend running on port ${PORT}`);
  logLine(`Backend started on port ${PORT}`);
});
