import { OutputPort } from '..';
import { ICounterParty, ListResponse } from '../..';

export interface CounterPartyOutputPort
  extends OutputPort<{
    listCounterParties: [ListResponse<ICounterParty>, object];
    getCounterPartyDetails: [ICounterParty, object];
    matchCounterParty: [{ counterParty: ICounterParty | null }, object];

    createCounterParty: [ICounterParty, object];
    updateCounterParty: [ICounterParty, object];
    deleteCounterParty: [ICounterParty, object];

    batchDeleteCounterParties: [ListResponse<ICounterParty>, object];
  }> {}
