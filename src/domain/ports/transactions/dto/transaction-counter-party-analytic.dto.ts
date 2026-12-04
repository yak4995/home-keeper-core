import { ID } from '../../..';

export interface ITransactionCounterPartyAnalyticDto {
  from: Date;
  to: Date;
  isOutcome: boolean;
  accountIds: ID[];
  currencyId: ID;
}
