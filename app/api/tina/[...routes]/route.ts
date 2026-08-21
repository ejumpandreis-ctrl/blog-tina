import { NextRequest, NextResponse } from "next/server";
import { LocalBackendAuthProvider, TinaNodeBackend } from "@tinacms/datalayer";
import databaseClient from "@/tina/__generated__/databaseClient";

const tinaBackend = TinaNodeBackend({
  authProvider: LocalBackendAuthProvider(),
  databaseClient,
});

async function handler(request: NextRequest) {
  const body = request.method === "GET" ? undefined : await request.text();
  const headers = Object.fromEntries(request.headers.entries());
  const responseHeaders = new Headers();
  let responseBody = "";
  let status = 200;

  const req = Object.assign(new ReadableStream(), { method: request.method, headers, body });
  const res = {
    statusCode: 200,
    setHeader(name: string, value: string | string[]) { responseHeaders.set(name, Array.isArray(value) ? value.join(", ") : value); },
    end(value?: string) { responseBody = value || ""; status = this.statusCode; },
    write(value: string) { responseBody += value; },
  };

  await tinaBackend(req as never, res as never);
  return new NextResponse(responseBody, { status, headers: responseHeaders });
}

export { handler as GET, handler as POST };
