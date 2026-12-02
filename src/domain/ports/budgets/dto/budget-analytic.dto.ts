import { BudgetAnalyticType, ID } from '../../..';

export interface IBudgetAnalyticDto {
  // Plan or difference across the selected budget items.
  type: BudgetAnalyticType;
  // Items can belong to different households, but must cover the same budget period.
  budgetItemIds: ID[];
  accountIds: ID[];
  // Currency used for both planned and actual amounts in the result.
  currencyId: ID;
}
