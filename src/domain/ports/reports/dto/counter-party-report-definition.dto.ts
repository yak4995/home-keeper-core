import { AnalyticMetric, ID } from '../../..';

import { IReportDefinitionDto } from './report-definition.dto';

export interface ICounterPartyReportDefinitionDto extends IReportDefinitionDto {
  accountId?: ID;
  isOutcome: boolean;
  metric: AnalyticMetric;
}
