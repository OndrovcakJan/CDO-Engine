export interface RatingConfig {
  rating: string;
  count: number;
  pdRange: [number, number];
  rrRange: [number, number];
  medianEad: number;
}

export const LoanRatingConfig: RatingConfig[] = [
  {
    rating: "AAA",
    count: 200,
    pdRange: [0.0001, 0.0005],
    rrRange: [0.7, 0.8],
    medianEad: 5_000_000,
  },
  {
    rating: "A",
    count: 300,
    pdRange: [0.001, 0.005],
    rrRange: [0.6, 0.7],
    medianEad: 2_750_000,
  },
  {
    rating: "BBB",
    count: 300,
    pdRange: [0.01, 0.025],
    rrRange: [0.5, 0.6],
    medianEad: 1_500_000,
  },
  {
    rating: "B",
    count: 150,
    pdRange: [0.05, 0.1],
    rrRange: [0.35, 0.45],
    medianEad: 500_000,
  },
  {
    rating: "CCC",
    count: 50,
    pdRange: [0.2, 0.35],
    rrRange: [0.2, 0.3],
    medianEad: 250_000,
  },
];
