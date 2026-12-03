import { ID } from '../../..';

export interface ICounterPartyMatchDto {
  // Match only counterparties belonging to this household.
  householdId: ID;
  description: string;
}
