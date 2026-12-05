import { ITransactionCategory, IAccount, IReportDefinition } from '..';
import { ReportType } from '../..';

export interface ITransactionsReportDefinition extends IReportDefinition {
  reportType: ReportType.TRANSACTIONS;
  // Dashboard sum distribution: child subtrees and direct transactions of this category.
  category: ITransactionCategory;
  // Omitted means all accounts accessible to the owner; never query without an access scope.
  accounts?: IAccount[];
}
