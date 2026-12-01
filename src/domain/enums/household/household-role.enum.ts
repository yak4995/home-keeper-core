export enum HouseholdRole {
  // One owner per household; full access, including member role changes.
  OWNER = 'OWNER',
  // Read and create entities; cannot edit, delete, or manage invitations.
  MEMBER = 'MEMBER',
  // Read-only access to household entities.
  AUDITOR = 'AUDITOR',
}
