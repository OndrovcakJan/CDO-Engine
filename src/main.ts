import { Portfolio } from "./types/portfolio.js";

const portfolio = Portfolio.generatePortfolio();

console.log(`Vygenerováno úvěrů: ${portfolio.length}`);

const n = 816;

const sampleLoan = portfolio[n];
console.log(`Ukázka úvěru ${n + 1}:`, {
  id: sampleLoan?.loan_id,
  rating: sampleLoan?.rating,
  ead: sampleLoan?.ead,
  pd: sampleLoan?.pd,
  lgd: sampleLoan?.lgd,
  expectedLoss: sampleLoan?.expected_loss,
});

//run: npx tsx main.ts