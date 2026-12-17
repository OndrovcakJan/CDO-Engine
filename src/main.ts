import { Portfolio } from "./types/portfolio.js";

const portfolio = Portfolio.generatePortfolio();

function toFormated(n: number) {
  const m: string = new Intl.NumberFormat("de-CH").format(n);
  return m;
}

const totalExpectedLoss = portfolio.reduce((sum, loan) => {
  return sum + loan.ead * loan.pd * loan.lgd;
}, 0);

const totalEad = portfolio.reduce((sum, loan) => {
  return sum + loan.ead;
}, 0);

const totalLoss = portfolio.reduce((sum, loan) => {
  return sum + loan.loss;
}, 0);

const totalExpectedLossFormated = toFormated(totalExpectedLoss);
const totalEadFormated = toFormated(totalEad);
const totalLossFormated = toFormated(totalLoss);

const defaulted_count = portfolio.reduce(
  (acc, loan) => acc + (loan.defaulted ? 1 : 0),
  0,
);

const pd_eadweighted_numerator = portfolio.reduce((sum, loan) => {
  return sum + loan.ead * loan.pd;
}, 0);

const pd_eadweighted = pd_eadweighted_numerator / totalEad;

const n = 99;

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

console.log(`expected loss portfolia: ${totalExpectedLossFormated}`);
console.log(`total ead of portfolio: ${totalEadFormated}`);
console.log(`total portfolio loss ($): ${totalLossFormated}`);
console.log(`total portfolio loss (%): ${(totalLoss / totalEad) * 100}`);
console.log(`loans defaulted: ${defaulted_count}`);
console.log(`average weighted pd (%): ${pd_eadweighted * 100}`);
console.log(`economy: ${Portfolio.lastEconomyZ}`);

//run /src: npx tsx main.ts
