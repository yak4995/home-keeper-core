import { ID, TransactionType } from '../../..';

export interface ITransactionCategoryDto {
  name: string;
  parentCategoryId?: ID;
  // Must match the parent category type when a parent is supplied.
  type: TransactionType;
  householdId?: ID;
}
