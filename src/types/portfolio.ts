import type { Loan } from "./loan.ts";
import { LogNormal } from "../math/ead-lognormal.js";
import { randomNum } from "../math/random-num-range.js";
import { LoanRatingConfig, RatingConfig } from "../config/loan-rating-config.js";

const loans: Loan[] = [];

class Portfolio {}
