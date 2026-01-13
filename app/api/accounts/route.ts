import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()

  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const accounts = await prisma.account.findMany({
    where: {
      userId: session.user.id,
    },
    select: {
      id: true,
      provider: true,
      image: true,
    } as any,
  })

  return NextResponse.json({ accounts })
}
