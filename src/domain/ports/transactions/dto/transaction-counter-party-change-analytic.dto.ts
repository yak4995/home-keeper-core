import { AnalyticMetric, Period } from '../../../enums';

import { ITransactionCounterPartyAnalyticDto } from './transaction-counter-party-analytic.dto';

export interface ITransactionCounterPartyChangeAnalyticDto extends ITransactionCounterPartyAnalyticDto {
  // IANA zone used for calendar boundaries; omitted for the existing server-zone behaviour.
  timeZone?: string;
  granularity: Period;
  metric: AnalyticMetric;
}
