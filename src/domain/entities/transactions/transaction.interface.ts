import { ID, IPersistantEntity, IAccount, ICurrency, ITransactionCategory, ICounterParty } from '..';
import { TransactionDirection } from '../../enums';

export interface ITransaction extends IPersistantEntity {
  date: Date;
  amount: number;
  // DEBIT decreases the account balance; CREDIT increases it.
  // INCOME requires CREDIT, OUTCOME requires DEBIT, TRANSFER allows either.
  direction: TransactionDirection;
  transferId?: ID | null;
  currency: ICurrency;
  account: IAccount;
  transactionCategory: ITransactionCategory;
  counterParty?: ICounterParty | null;
  description?: string;
}
