import { IAccount, IReportDefinition } from '..';
import { ReportType, TransactionType } from '../..';

export interface ICounterPartyReportDefinition extends IReportDefinition {
  reportType: ReportType.COUNTER_PARTIES;
  // Dashboard sum distribution, including transactions without a counterparty.
  type: TransactionType.INCOME | TransactionType.OUTCOME;
  // Omitted means all accounts accessible to the owner; never query without an access scope.
  accounts?: IAccount[];
}
