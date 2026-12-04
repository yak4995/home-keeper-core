import { IAccount, IPersistantEntity } from '..';
import { AnalyticMetric } from '../..';

export interface ICounterPartyReportDefinition extends IPersistantEntity {
  isOutcome: boolean;
  metric: AnalyticMetric;
  account?: IAccount;
}
