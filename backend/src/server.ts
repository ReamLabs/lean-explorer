import { app } from "./app";
import { env } from "./config/env";
import { disconnectDatabase, prisma } from "./lib/prisma";

const startServer = async (): Promise<void> => {
  await prisma.$connect();

  const server = app.listen(env.port, () => {
    console.log(`Server listening on port ${env.port}`);
  });

  let isShuttingDown = false;

  const shutdown = async (signal: NodeJS.Signals): Promise<void> => {
    if (isShuttingDown) {
      return;
    }

    isShuttingDown = true;
    console.log(`Received ${signal}, shutting down`);

    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.on("SIGTERM", () => {
    void shutdown("SIGTERM");
  });
};

void startServer().catch(async (error: unknown) => {
  console.error("Failed to start server", error);
  await disconnectDatabase().catch(() => undefined);
  process.exit(1);
});
