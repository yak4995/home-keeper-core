import { ReportDefinitionDto, RestoreReportSubscriptionsDto, InputPort } from '..';
import { ID } from '../..';

export interface ReportInputPort
  extends InputPort<{
    subscribe: [ReportDefinitionDto, object];
    unsubscribe: [{ userId: ID; id: ID }, object];
    getSubscriptions: [{ userId: ID }, object];
    // Restore saved IDs and settings during saga compensation without creating new subscriptions or emails.
    restoreSubscriptions: [RestoreReportSubscriptionsDto, void];
    // Build and immediately email the report to userId's email without saving a subscription.
    // Apply the same access checks, period rules, currency and no-data handling as scheduled reports.
    // Do not wait for the next scheduled run or change any existing subscription.
    sendReport: [ReportDefinitionDto, object];
  }> {}
