import { IPersistantEntity, IAccount, ICurrency, ITransactionCategory, ICounterParty } from '..';

export interface ITransaction extends IPersistantEntity {
  date: Date;
  amount: number;
  currency: ICurrency;
  account: IAccount;
  transactionCategory: ITransactionCategory;
  counterParty?: ICounterParty | null;
  description?: string;
}
