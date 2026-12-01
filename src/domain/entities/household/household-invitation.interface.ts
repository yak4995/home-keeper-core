import { IPersistantEntity, IHousehold, IUser } from '..';
import { HouseholdInvitationStatusEnum, HouseholdRole } from '../..';

export interface IHouseholdInvitation extends IPersistantEntity {
  household: IHousehold;
  user: IUser;
  status: HouseholdInvitationStatusEnum;
  role: HouseholdRole;
}
