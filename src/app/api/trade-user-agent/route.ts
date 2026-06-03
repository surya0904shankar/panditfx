import { neon } from '@neondatabase/serverless';
import { NextResponse } from 'next/server';
import * as UAParserPkg from 'ua-parser-js';

const createTableSql = `
  CREATE TABLE IF NOT EXISTS trade_user_agent_data (
    trade_id text PRIMARY KEY,
    user_agent text NOT NULL,
    parsed_data jsonb NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )
`;

export async function POST(request: Request) {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    return NextResponse.json(
      { ok: false, error: 'DATABASE_URL is not configured' },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  const tradeId = body?.tradeId;
  const userAgent = body?.userAgent;
  const clientDevice = body?.clientDevice ?? null;

  if (!tradeId || !userAgent) {
    return NextResponse.json(
      { ok: false, error: 'tradeId and userAgent are required' },
      { status: 400 }
    );
  }

  const parser = new UAParserPkg.UAParser(userAgent);
  const parsed = parser.getResult();
  const clientModel = clientDevice?.highEntropyValues?.model || null;
  const mergedParsed = {
    ...parsed,
    browser: {
      ...parsed.browser,
    },
    device: {
      ...parsed.device,
      model: parsed.device?.model || clientModel || null,
    },
    clientDevice,
  };
  const sql = neon(databaseUrl);

  await sql.unsafe(createTableSql);

  await sql`
    INSERT INTO trade_user_agent_data (trade_id, user_agent, parsed_data, updated_at)
    VALUES (${tradeId}, ${userAgent}, ${JSON.stringify(mergedParsed)}::jsonb, now())
    ON CONFLICT (trade_id)
    DO UPDATE SET
      user_agent = EXCLUDED.user_agent,
      parsed_data = EXCLUDED.parsed_data,
      updated_at = now()
  `;

  return NextResponse.json({ ok: true });
}