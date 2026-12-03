import { ID } from '../../..';

export interface ICounterPartyDto {
  name: string;
  householdId: ID;
  descriptionRules: string[];
  transactionCategoryId?: ID | null;
}
