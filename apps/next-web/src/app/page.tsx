const GATEWAY_URL =
  process.env.GRAPHQL_GATEWAY_URL ?? "http://localhost:4000/graphql";

type HealthResult = {
  data?: { health: { status: string; service: string } };
  errors?: { message: string }[];
};

async function getGatewayHealth(): Promise<HealthResult> {
  try {
    const res = await fetch(GATEWAY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: "{ health { status service } }" }),
      cache: "no-store",
    });
    return (await res.json()) as HealthResult;
  } catch (err) {
    return { errors: [{ message: (err as Error).message }] };
  }
}

export default async function Home() {
  const result = await getGatewayHealth();
  const health = result.data?.health;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-3xl font-semibold text-black dark:text-zinc-50">
        GodSpeed Trading Dashboard
      </h1>
      <div className="flex flex-col items-center gap-2 rounded-lg border border-zinc-200 bg-white px-8 py-6 dark:border-zinc-800 dark:bg-zinc-950">
        {health ? (
          <>
            <span className="flex items-center gap-2 text-lg font-medium text-emerald-600 dark:text-emerald-400">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              graphql-gateway: {health.status}
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              service: {health.service}
            </span>
          </>
        ) : (
          <>
            <span className="flex items-center gap-2 text-lg font-medium text-red-600 dark:text-red-400">
              <span className="h-2.5 w-2.5 rounded-full bg-red-500" />
              graphql-gateway unreachable
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {result.errors?.[0]?.message ?? "unknown error"}
            </span>
          </>
        )}
      </div>
    </div>
  );
}
