import { Loan } from "./loan.js";
import { LogNormalEad } from "../math/ead-lognormal.js";
import { randomUniform } from "../math/random-num-range.js";
import { LoanRatingConfig } from "../config/loan-rating-config.js";
import type { RatingConfig } from "../config/loan-rating-config.js";
import { RandomNormal } from "../math/box-muller-transform.js";
import { correlation_factor } from "../math/constants.js";
import { inverseNormalCDF } from "../math/acklams-approximation.js";

const loans: Loan[] = [];

export class Portfolio {
  private static _lastEconomyZ: number | null = null;

  static get lastEconomyZ(): number | null {
    return this._lastEconomyZ;
  }

  static generatePortfolio(config: RatingConfig[] = LoanRatingConfig): Loan[] {
    const portfolio: Loan[] = [];
    let idCounter = 1;
    const economyZ = RandomNormal();
    //const economyZ = 3;
    this._lastEconomyZ = economyZ;

    for (const entry of config) {
      for (let i = 0; i < entry.count; i++) {
        const loanId = `LOAN_${entry.rating}_${String(idCounter++).padStart(4, "0")}`;
        const maturity = 1.0;
        const interest_rate = 0.05;
        let defaulted = false;
        const j = 0;
        let Loss = 0;

        //const correlation_factor = 0.15;

        const ead = LogNormalEad(entry.medianEad, 0.25);
        const pd = randomUniform(entry.pdRange[0], entry.pdRange[1]);
        const recovery_rate = randomUniform(entry.rrRange[0], entry.rrRange[1]);

        let lgd = 1.0 - recovery_rate;

        const idiosyncratic_shock = RandomNormal();

        //one-factor gaussian copula
        let latent_variableX =
          Math.sqrt(correlation_factor) * economyZ +
          Math.sqrt(1 - correlation_factor) * idiosyncratic_shock;

        let default_threshold = inverseNormalCDF(pd);

        if (latent_variableX < default_threshold) {
          defaulted = true;

          Loss = ead * lgd;
        }

        const loan = new Loan(
          loanId,
          ead,
          pd,
          recovery_rate,
          maturity,
          interest_rate,
          correlation_factor,
          entry.rating,
          idiosyncratic_shock,
          latent_variableX,
          defaulted,
          Loss,
        );

        portfolio.push(loan);
      }
    }

    return portfolio;
  }
}
