// /api/meta
export async function GET() {
  return Response.json({
    version: process.env.NEXT_PUBLIC_APP_VERSION,
    env: process.env.NODE_ENV
  })
}
