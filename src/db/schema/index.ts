import { account, session, user, verification } from './auth';

export const table = {
  account,
  user,
  session,
  verification,
} as const;
