import { Portfolio } from "./types/portfolio.js";

const portfolio = Portfolio.generatePortfolio();

console.log(`Vygenerováno úvěrů: ${portfolio.length}`);

const sampleLoan = portfolio[0];
console.log("Ukázka úvěru:", {
  id: sampleLoan?.loan_id,
  rating: sampleLoan?.rating,
  ead: sampleLoan?.ead,
  pd: sampleLoan?.pd,
  lgd: sampleLoan?.lgd,
  expectedLoss: sampleLoan?.expected_loss,
});
