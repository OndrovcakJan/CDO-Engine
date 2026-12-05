import { Portfolio } from "./types/portfolio.js";

const portfolio = Portfolio.generatePortfolio();

const totalExpectedLoss = portfolio.reduce((sum, loan) => {
  return sum + loan.ead * loan.pd * loan.lgd;
}, 0);

const totalEad = portfolio.reduce((sum, loan) => {
  return sum + loan.ead;
}, 0);

const totalEadFormated: string = new Intl.NumberFormat("de-CH").format(
  totalEad,
);

const totalLoss = portfolio.reduce((sum, loan) => {
  return sum + loan.loss;
}, 0);

const totalLossFormated: string = new Intl.NumberFormat("de-CH").format(
  totalLoss,
);


const n = 990;

console.log(`Vygenerováno úvěrů: ${portfolio.length}`);

const sampleLoan = portfolio[n];
console.log(`Ukázka úvěru ${n + 1}:`, {
  id: sampleLoan?.loan_id,
  rating: sampleLoan?.rating,
  ead: sampleLoan?.ead,
  pd: sampleLoan?.pd,
  lgd: sampleLoan?.lgd,
  expectedLoss: sampleLoan?.expected_loss,
  idiosyncratic_shock: sampleLoan?.idiosyncratic_shock,
  latent_variableX: sampleLoan?.latent_variableX,
  defaulted: sampleLoan?.defaulted,
  loss: sampleLoan?.loss,
});

console.log(`expected loss portfolia: ${totalExpectedLoss}`);
console.log(`total ead of portfolio: ${totalEadFormated}`);
console.log(`total portfolio loss ($): ${totalLossFormated}`);
console.log(`total portfolio loss (%): ${totalLoss / 100 }`);


//run /src: npx tsx main.ts
