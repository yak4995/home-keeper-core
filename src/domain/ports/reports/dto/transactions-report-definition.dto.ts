import { ReportType } from '../../..';
import { ID } from '../../..';
import { IReportDefinitionDto } from '../..';

export interface ITransactionsReportDefinitionDto extends IReportDefinitionDto {
  reportType: ReportType.TRANSACTIONS;
  // Omitted means all accessible accounts; an explicit selection must not be empty.
  accountIds?: ID[];
  categoryId: ID;
}
