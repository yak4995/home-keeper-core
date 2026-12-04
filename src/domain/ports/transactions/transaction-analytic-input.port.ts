import {
  ITransactionAnalyticDto,
  ITransactionChangeAnalyticDto,
  ITransactionCounterPartyAnalyticDto,
  ITransactionCounterPartyChangeAnalyticDto,
  InputPort,
} from '..';

export interface TransactionAnalyticInputPort
  extends InputPort<{
    getMaxTransaction: [ITransactionAnalyticDto, object];
    getMinTransaction: [ITransactionAnalyticDto, object];
    getTransactionsCount: [ITransactionAnalyticDto, object];
    getTransactionsSum: [ITransactionAnalyticDto, object];
    getTransactionsAverage: [ITransactionAnalyticDto, object];
    getTransactionsMedian: [ITransactionAnalyticDto, object];
    getTransactionsSumRatio: [ITransactionAnalyticDto, object];
    getTransactionsCountRatio: [ITransactionAnalyticDto, object];
    getTransactionsChange: [ITransactionChangeAnalyticDto, object];
    getTransactionsSumRatioByCounterParty: [ITransactionCounterPartyAnalyticDto, object];
    getTransactionsCountRatioByCounterParty: [ITransactionCounterPartyAnalyticDto, object];
    getTransactionsChangeByCounterParty: [ITransactionCounterPartyChangeAnalyticDto, object];
  }> {}
