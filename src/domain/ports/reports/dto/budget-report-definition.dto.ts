import { ReportType } from '../../..';
import { ID } from '../../..';
import { IReportDefinitionDto } from '../..';

export interface IBudgetReportDefinitionDto extends IReportDefinitionDto {
  reportType: ReportType.BUDGETS;
  // Must identify a parent category, not an item of a specific budget.
  // Resolve matching budget items for the requested period and compare subitems as plan versus actual.
  categoryId: ID;
}
