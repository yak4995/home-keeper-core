import { ITransactionCategory, IReportDefinition } from '..';
import { ReportType } from '../..';

export interface IBudgetsReportDefinition extends IReportDefinition {
  reportType: ReportType.BUDGETS;
  // Select a parent category and resolve its budget items for each report period.
  // Compare subitems from accessible budgets covering that calendar period.
  // Always show both plan and actual, using the dashboard conversion rules.
  category: ITransactionCategory;
}
