import { NextRequest, NextResponse } from 'next/server';
import { requireAuth } from '@/server/auth/guard';
import { formatErrorResponse } from '@/server/errors/api-error';
import { db } from '@/db/client';
import { users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { updateProfileSchema } from '@/server/validation/schemas';

export const dynamic = 'force-dynamic';

const profileColumns = {
  id: true,
  email: true,
  name: true,
  createdAt: true,
  onboardedAt: true,
  preferences: true,
} as const;

export async function GET(req: NextRequest) {
  try {
    const authUser = await requireAuth(req);
    const user = await db.query.users.findFirst({
      where: eq(users.id, authUser.id),
      columns: profileColumns,
    });

    return NextResponse.json({ user });
  } catch (err) {
    return formatErrorResponse(err);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const authUser = await requireAuth(req);
    const input = updateProfileSchema.parse(await req.json());
    const current = await db.query.users.findFirst({
      where: eq(users.id, authUser.id),
      columns: { preferences: true, onboardedAt: true },
    });

    const [user] = await db
      .update(users)
      .set({
        ...(input.name ? { name: input.name } : {}),
        ...(input.preferences
          ? { preferences: { ...(current?.preferences ?? {}), ...input.preferences } }
          : {}),
        ...(input.onboarded && !current?.onboardedAt ? { onboardedAt: new Date() } : {}),
        updatedAt: new Date(),
      })
      .where(eq(users.id, authUser.id))
      .returning({
        id: users.id,
        email: users.email,
        name: users.name,
        createdAt: users.createdAt,
        onboardedAt: users.onboardedAt,
        preferences: users.preferences,
      });

    return NextResponse.json({ user });
  } catch (err) {
    return formatErrorResponse(err);
  }
}
