import { Period } from '../../..';
import { ID } from '../../..';

export interface IReportDefinitionDto {
  // Closed calendar periods in the user's timezone; weeks start on Monday.
  period: Period;
  // Currency and timezone come from this user, not from client overrides.
  userId: ID;
}
