import "dotenv/config";

const parsePort = (value: string | undefined): number => {
  const fallbackPort = 3001;

  if (!value) {
    return fallbackPort;
  }

  const parsedPort = Number(value);

  return Number.isInteger(parsedPort) && parsedPort > 0 ? parsedPort : fallbackPort;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: parsePort(process.env.PORT),
  databaseUrl: process.env.DATABASE_URL ?? "",
};
