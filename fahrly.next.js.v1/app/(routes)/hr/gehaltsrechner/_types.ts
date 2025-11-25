export type ParsedRow = Record<string, string>;

export type SalaryCalcOptions = {
  umsatzanteilPct: number;
  fahrerBehaeltBargeld: boolean;
  mitMwSt: boolean;
};

export type SalaryResultRow = {
  index: number;
  raw: ParsedRow;
  umsatzNetto?: number;
  umsatzBrutto?: number;
  fahrerAnteil?: number;
  warnings?: string[];
};

