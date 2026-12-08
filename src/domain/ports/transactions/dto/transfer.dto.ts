import { ID } from '../../../entities';

/** Both legs must be persisted, updated and deleted in one database transaction. */
export interface ITransferDto {
  transferId: ID;
  date: Date;
  fromAccountId: ID;
  toAccountId: ID;
  // Positive amounts in the respective account currencies, in minor units.
  fromAmount: number;
  toAmount: number;
  transactionCategoryId: ID;
  description?: string;
}
