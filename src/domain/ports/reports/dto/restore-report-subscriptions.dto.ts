import { ID, ReportDefinition } from '../../..';

export interface RestoreReportSubscriptionsDto {
  userId: ID;
  subscriptions: ReportDefinition[];
}
