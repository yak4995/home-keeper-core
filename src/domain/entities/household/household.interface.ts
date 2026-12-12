import { IPersistantEntity, IHouseholdInvitation, IUser, IAccount, IBudget, ITransactionCategory } from '..';

import { IHouseholdConfig } from './household-config.interface';

export interface IHousehold extends IPersistantEntity {
  name: string;
  isOwn: boolean;
  config: IHouseholdConfig;
  invitations: IHouseholdInvitation[];
  members: IUser[];

  accounts: IAccount[];
  budgets: IBudget[];
  transactionCategories: ITransactionCategory[];
}
