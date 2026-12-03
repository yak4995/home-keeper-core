import { ID } from '../../..';

export interface ITransactionDto {
  date: Date;
  amount: number;
  currencyId: ID;
  accountId: ID;
  transactionCategoryId: ID;
  // Manual assignment does not apply the counterparty category.
  counterPartyId?: ID | null;
  description?: string;
}
