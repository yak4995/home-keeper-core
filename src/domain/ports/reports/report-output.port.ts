import { OutputPort } from '..';
import { ReportDefinition } from '../..';

export interface ReportOutputPort
  extends OutputPort<{
    subscribe: [ReportDefinition, object];
    unsubscribe: [{ id: ReportDefinition['id'] }, object];
    getSubscriptions: [ReportDefinition[], object];
    sendReport: [{ result: boolean }, object];
  }> {}
