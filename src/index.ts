import { cors } from '@elysiajs/cors';
import { swagger } from '@elysiajs/swagger';
import { Elysia } from 'elysia';
import { auth, OpenAPI } from './auth';
import { defaultResponseModel } from './responses';

const port = Number(process.env.APP_PORT as string);

const app = new Elysia()
  .use(
    swagger({
      documentation: {
        components: await OpenAPI.components,
        paths: await OpenAPI.getPaths(),
      },
    })
  )
  .use(
    cors({
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
      credentials: true,
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  )
  .mount(auth.handler)
  .use(defaultResponseModel)
  .get('/', async ({ request, status }) => {
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    return status(200, {
      status: 'success',
      data: session,
    });
  })
  .listen(port);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
