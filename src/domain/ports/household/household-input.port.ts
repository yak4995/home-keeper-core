import { IHouseholdDto, IHouseholdInvitationDto, InputPort, IProjectionDto } from '..';
import { ID, IHousehold, IHouseholdInvitation, IIdentificationDto } from '../..';

export interface HouseholdInputPort
  extends InputPort<{
    // from household member:
    getSentInvitations: [IIdentificationDto, object];
    createInvitation: [{ userId: ID } & IHouseholdInvitationDto, object];
    updateInvitation: [IHouseholdInvitationDto & IIdentificationDto, object];
    deleteInvitation: [IIdentificationDto, object];

    getUserHouseholds: [{ memberId: ID } & IProjectionDto<IHousehold>, object];
    getHousehold: [IIdentificationDto & IProjectionDto<IHousehold>, object];

    createHousehold: [{ memberId: ID } & IHouseholdDto, object];
    updateHousehold: [IHouseholdDto & IIdentificationDto, object];
    leave: [IIdentificationDto, object];

    // from external user:
    getInvitations: [{ userId: ID }, object];
    accept: [IIdentificationDto, object];
    reject: [IIdentificationDto, object];

    // from system:
    deleteHousehold: [IIdentificationDto, object];
    getHouseholdsByIds: [{ ids: ID[] } & IProjectionDto<IHousehold>, object];
    getInvitationsByUserIds: [{ userIds: ID[] } & IProjectionDto<IHouseholdInvitation>, object];

    // for clearing cache, etc...
    syncState: [{ userIds: ID[] }, object];
    /*
      This is used in the context of a saga to restore invitations
      that were deleted as part of a larger operation
      that failed and needs to be rolled back.
    */
    restoreInvitations: [{ invitations: IHouseholdInvitation[] }, void];
  }> {}
