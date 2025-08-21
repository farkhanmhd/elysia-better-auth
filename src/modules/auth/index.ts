import { Elysia } from 'elysia';
import { authClient } from '@/auth-client';

export const authController = new Elysia({ prefix: '/auth' }).get(
  '/sign-in',
  async ({ status }) => {
    const data = await authClient.signIn.social({
      provider: 'google',
    });

    console.log(data);

    return status(200, {
      status: 'success',
      message: `${data}`,
    });
  }
);
