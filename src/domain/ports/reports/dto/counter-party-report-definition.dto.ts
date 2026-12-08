import { ReportType, TransactionType, ID } from '../../..';

import { IReportDefinitionDto } from './report-definition.dto';

export interface ICounterPartyReportDefinitionDto extends IReportDefinitionDto {
  reportType: ReportType.COUNTER_PARTIES;
  // Omitted means all accessible accounts; an explicit selection must not be empty.
  accountIds?: ID[];
  type: TransactionType.INCOME | TransactionType.OUTCOME;
}
