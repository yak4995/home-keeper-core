import { ID, TransactionDirection } from '../../..';

export interface ITransactionDto {
  date: Date;
  amount: number;
  // Must agree with the category: INCOME = CREDIT, OUTCOME = DEBIT.
  // TRANSFER supports both directions and must still affect the account balance.
  direction: TransactionDirection;
  // Transfer legs share this ID and must be mutated atomically when paired.
  // Absent or null for non-transfer transactions; unmatched imported legs may omit it.
  transferId?: ID | null;
  currencyId: ID;
  accountId: ID;
  transactionCategoryId: ID;
  // Manual assignment does not apply the counterparty category.
  counterPartyId?: ID | null;
  description?: string;
}
