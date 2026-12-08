import { ID, TransactionType } from '../../..';

export interface ITransactionCounterPartyAnalyticDto {
  from: Date;
  to: Date;
  // Income/expense analytics exclude internal transfers.
  type: TransactionType.INCOME | TransactionType.OUTCOME;
  accountIds: ID[];
  currencyId: ID;
}
