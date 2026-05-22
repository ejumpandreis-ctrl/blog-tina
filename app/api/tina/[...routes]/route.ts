import { NextRequest, NextResponse } from "next/server";
import { isLocalEnvironment, LocalBackendAuthProvider } from "@tinacms/datalayer";
import { TinaNodeBackend } from "@tinacms/datalayer";
import databaseClient from "@/tina/__generated__/databaseClient";

const isLocal = isLocalEnvironment();

let tinaBackend: TinaNodeBackend;

const getBackend = () => {
  if (!tinaBackend) {
    tinaBackend = new TinaNodeBackend({
      authProvider: isLocal
        ? LocalBackendAuthProvider()
        : undefined,
      databaseClient,
    });
  }
  return tinaBackend;
};

const handler = async (req: NextRequest) => {
  try {
    const backend = getBackend();
    return backend.handleRequest(req);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
};

export { handler as GET, handler as POST };
