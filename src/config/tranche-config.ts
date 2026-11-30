export interface TrancheConfig {
  name: string;
  attachment_point: number;
  detachment_point: number;
  tranche_width: number;
  /*
    get tranche_width(a: number, d: number){
        return d - a;
    }
        */
}

export const PortfolioTrancheConfig: TrancheConfig[] = [
  {
    name: "Equity",
    attachment_point: 0,
    detachment_point: 0.07,
    tranche_width: 0.07,
  },
  {
    name: "Mezzanine",
    attachment_point: 0.07,
    detachment_point: 0.15,
    tranche_width: 0.08,
  },
  {
    name: "Senior",
    attachment_point: 0.15,
    detachment_point: 1,
    tranche_width: 0.85,
  },
];
