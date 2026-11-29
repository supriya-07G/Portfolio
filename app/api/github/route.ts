import { NextResponse } from 'next/server';
import { getGitHubOverview } from '../../../lib/github';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getGitHubOverview();
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': data.ok
        ? 'public, s-maxage=3600, stale-while-revalidate=86400'
        : 'no-store',
    },
  });
}
