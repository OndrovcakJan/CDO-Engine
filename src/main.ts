import { Portfolio } from "./types/portfolio.js";

const portfolio = Portfolio.generatePortfolio();

const totalExpectedLoss = portfolio.reduce((sum, loan) => {
  return sum + loan.ead * loan.pd * loan.lgd;
}, 0);

const n = 816;

console.log(`Vygenerováno úvěrů: ${portfolio.length}`);

const sampleLoan = portfolio[n];
console.log(`Ukázka úvěru ${n + 1}:`, {
  id: sampleLoan?.loan_id,
  rating: sampleLoan?.rating,
  ead: sampleLoan?.ead,
  pd: sampleLoan?.pd,
  lgd: sampleLoan?.lgd,
  expectedLoss: sampleLoan?.expected_loss,
});

console.log(`expected loss portfolia: ${totalExpectedLoss}`);
//run: npx tsx main.ts
