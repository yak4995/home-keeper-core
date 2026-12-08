import { IPersistantEntity, IHousehold } from '..';
import { TransactionType } from '../../enums';

export interface ITransactionCategory extends IPersistantEntity {
  name: string;
  // Denormalized from the root category; descendants must have the same type.
  type: TransactionType;
  parent?: ITransactionCategory;
  owner?: IHousehold;
}

/** Only income and expense categories may be assigned to budget items. */
export interface IBudgetCategory extends ITransactionCategory {
  type: TransactionType.INCOME | TransactionType.OUTCOME;
}
