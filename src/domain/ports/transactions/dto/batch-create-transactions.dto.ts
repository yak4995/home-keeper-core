import { ITransactionDto } from './transaction.dto';

export interface IBatchCreateTransactionsDto {
  data: ITransactionDto[];
  assignCounterParties?: boolean;
}
