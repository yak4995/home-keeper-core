import { IPersistantEntity, ITransactionCategory, IHousehold } from '..';

export interface ICounterParty extends IPersistantEntity {
  name: string;
  household: IHousehold;
  // Any non-empty keyword can match a literal substring, ignoring case.
  descriptionRules: string[];
  // Applied only when this counterparty is assigned automatically during import.
  transactionCategory?: ITransactionCategory | null;
}
