import { IBudgetReportDefinitionDto, ICounterPartyReportDefinitionDto, ITransactionsReportDefinitionDto } from '../..';

export type ReportDefinitionDto =
  | ITransactionsReportDefinitionDto
  | ICounterPartyReportDefinitionDto
  | IBudgetReportDefinitionDto;
