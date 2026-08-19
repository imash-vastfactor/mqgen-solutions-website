import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getOrSeedAdminUsers, hashPassword } from '@/lib/auth';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export async function GET() {
  try {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    let parsed = JSON.parse(data);

    // Ensure admin_users exists and is seeded
    const { db: updatedDb } = getOrSeedAdminUsers(parsed);
    return NextResponse.json(updatedDb);
  } catch (error) {
    return NextResponse.json({ error: 'Failed to read database' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Ensure passwords in admin_users are hashed if updated as plain text
    if (body.admin_users && Array.isArray(body.admin_users)) {
      body.admin_users = body.admin_users.map((user: any) => {
        if (user.password && !user.password.includes(':')) {
          user.password = hashPassword(user.password);
        }
        return user;
      });
    }

    fs.writeFileSync(DB_PATH, JSON.stringify(body, null, 2), 'utf-8');
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to write database' }, { status: 500 });
  }
}
