import { ID } from '../../..';

export interface IBatchUpdateTransactionsDto {
  ids: ID[];
  accountId?: ID;
  transactionCategoryId?: ID;
  // Manual assignment does not apply the counterparty category.
  counterPartyId?: ID | null;
}
