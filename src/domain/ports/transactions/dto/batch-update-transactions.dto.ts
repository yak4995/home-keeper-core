import { ID } from '../../..';

export interface IBatchUpdateTransactionsDto {
  ids: ID[];
  accountId?: ID;
  transactionCategoryId?: ID;
}
