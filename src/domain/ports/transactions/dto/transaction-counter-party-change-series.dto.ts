import { ID } from '../../..';

export interface ITransactionCounterPartyChangeSeriesDto {
  // Null identifies transactions without a counterparty.
  counterPartyId: ID | null;

  values: {
    [period: string]: [value: number | null, changePercent: number | null];
  };
}
