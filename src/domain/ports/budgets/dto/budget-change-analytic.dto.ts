import { ID, BudgetAnalyticType } from '../../..';

export interface IBudgetChangeAnalyticDto {
  // Selected households whose budget plans are combined.
  ownerIds: ID[];
  // Restrict plans to these budgets; omitted selections include every matching budget.
  budgetIds?: ID[];
  // Plan or difference across the selected households.
  type: BudgetAnalyticType;
  // Include budget items with this category and their descendants.
  categoryId: ID;
  accountIds: ID[];
  // Currency used for both planned and actual amounts in the result.
  currencyId: ID;
  // Shared IANA zone used to group plans and transactions by calendar month.
  timeZone: string;
  from: Date;
  to: Date;
  // Granularity is fixed at one month.
}
