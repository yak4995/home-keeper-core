import { IPersistantEntity, IBudget, IBudgetCategory } from '..';

export interface IBudgetItem extends IPersistantEntity {
  budget: IBudget;
  parent?: IBudgetItem;
  category: IBudgetCategory;
  dedicatedSum: number;
}
