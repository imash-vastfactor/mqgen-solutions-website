import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getOrSeedAdminUsers, verifyPassword, hashPassword } from '@/lib/auth';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, email, password, newPassword } = body;

    let db: any = {};
    try {
      db = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
    } catch (e) {
      db = {};
    }

    const { db: updatedDb, adminUsers } = getOrSeedAdminUsers(db);

    // Save seeded admin_users back to file if it was created/migrated
    if (!db.admin_users || db.admin_users.length === 0) {
      fs.writeFileSync(DB_PATH, JSON.stringify(updatedDb, null, 2), 'utf-8');
    }

    const cleanEmail = email ? email.trim().toLowerCase() : '';

    if (action === 'login') {
      const user = adminUsers.find(u => u.email.trim().toLowerCase() === cleanEmail);

      if (user && verifyPassword(password || '', user.password)) {
        return NextResponse.json({
          success: true,
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
          }
        });
      } else {
        return NextResponse.json({ success: false, error: 'Invalid email or password' }, { status: 401 });
      }
    } else if (action === 'reset') {
      const userIndex = adminUsers.findIndex(u => u.email.trim().toLowerCase() === cleanEmail);
      
      if (userIndex === -1) {
        return NextResponse.json({ success: false, error: 'Email address not found or not authorized' }, { status: 404 });
      }

      if (!newPassword || newPassword.trim().length < 4) {
        return NextResponse.json({ success: false, error: 'New password must be at least 4 characters long' }, { status: 400 });
      }

      adminUsers[userIndex].password = hashPassword(newPassword);
      adminUsers[userIndex].updatedAt = new Date().toISOString();
      updatedDb.admin_users = adminUsers;

      fs.writeFileSync(DB_PATH, JSON.stringify(updatedDb, null, 2), 'utf-8');
      return NextResponse.json({ success: true, message: 'Password updated successfully' });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    console.error('Auth error:', error);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
