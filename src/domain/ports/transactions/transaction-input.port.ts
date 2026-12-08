import {
  IBatchCreateTransactionsDto,
  IBatchUpdateTransactionsDto,
  IIdentificationDto,
  IProjectionDto,
  ITransactionDto,
  ITransferDto,
  InputPort,
} from '..';
import { FilterCriteria, ID, ITransaction } from '../..';
import { IListDto } from '../list.dto';

export interface TransactionInputPort
  extends InputPort<{
    getTransactionDetails: [IIdentificationDto & IProjectionDto<ITransaction>, object];
    getTransactions: [IListDto<ITransaction>, object];
    getConvertedTransactions: [IListDto<ITransaction> & { targetCurrency: ID }, object];

    createTransaction: [ITransactionDto, object];
    updateTransaction: [IIdentificationDto & ITransactionDto, object];
    deleteTransaction: [IIdentificationDto, object];

    createTransfer: [ITransferDto, object];
    updateTransfer: [ITransferDto, object];
    deleteTransfer: [{ transferId: ID }, object];

    batchCreateTransactions: [IBatchCreateTransactionsDto, object];
    batchUpdateTransactions: [IBatchUpdateTransactionsDto, object];
    batchDeleteTransactions: [FilterCriteria<ITransaction>, object];

    syncRate: [
      {
        from: ID;
        to: ID;
        forDate: Date;
        rate: number;
      },
      object,
    ];
    /*
      This is used in the context of a saga to restore transactions
      that were deleted as part of a larger operation
      that failed and needs to be rolled back.
    */
    restoreTransactions: [{ transactions: ITransaction[] }, void];
  }> {}
