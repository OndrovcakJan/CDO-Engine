export class Loan {
  loan_id: string;
  ead: number;
  pd: number;
  recovery_rate: number;
  maturity: number;
  interest_rate: number = 0.05;
  correlation_factor: number = 0.0;
  rating: string;
  idiosyncratic_shock: number;
  latent_variableX: number;
  defaulted: boolean = false;
  loss: number;

  constructor(
    loan_id: string,
    ead: number,
    pd: number,
    recovery_rate: number,
    maturity: number,
    interest_rate: number,
    correlation_factor: number,
    rating: string,
    idiosyncratic_shock: number,
    latent_variableX: number,
    defaulted: boolean,
    loss: number,
  ) {
    this.loan_id = loan_id;
    this.ead = ead;
    this.pd = pd;
    this.recovery_rate = recovery_rate;
    this.maturity = maturity;
    this.interest_rate = interest_rate;
    this.correlation_factor = correlation_factor;
    this.rating = rating;
    this.idiosyncratic_shock = idiosyncratic_shock;
    this.latent_variableX = latent_variableX;
    this.defaulted = defaulted;
    this.loss = loss;
  }

  get lgd() {
    return 1.0 - this.recovery_rate;
  }

  get expected_loss() {
    return this.ead * this.pd * this.lgd;
  }
}
