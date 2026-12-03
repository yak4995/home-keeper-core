import { IIdentificationDto, IListDto, IProjectionDto, InputPort } from '..';
import { FilterCriteria, ICounterParty } from '../..';

import { ICounterPartyDto } from './dto/counter-party.dto';
import { ICounterPartyMatchDto } from './dto/counter-party-match.dto';

export interface CounterPartyInputPort
  extends InputPort<{
    listCounterParties: [IListDto<ICounterParty>, object];
    getCounterPartyDetails: [IIdentificationDto & IProjectionDto<ICounterParty>, object];

    // Match any non-empty rule as a case-insensitive literal substring of the description.
    // Return null when no rule matches. Resolve multiple matches consistently in the adapter.
    matchCounterParty: [ICounterPartyMatchDto, object];

    createCounterParty: [ICounterPartyDto, object];
    updateCounterParty: [IIdentificationDto & ICounterPartyDto, object];
    deleteCounterParty: [IIdentificationDto, object];

    // From system: remove household counterparties and restore them if a saga fails.
    batchDeleteCounterParties: [FilterCriteria<ICounterParty>, object];
    restoreCounterParties: [{ counterParties: ICounterParty[] }, void];
  }> {}
