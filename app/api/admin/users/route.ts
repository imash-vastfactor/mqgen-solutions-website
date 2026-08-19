import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { getOrSeedAdminUsers, hashPassword } from '@/lib/auth';
import { formatPhoneNumber } from '@/lib/phone';

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

function readDb() {
  let db: any = {};
  try {
    db = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
  } catch (e) {
    db = {};
  }
  return getOrSeedAdminUsers(db);
}

function writeDb(db: any) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

// GET: Fetch list of admin users
export async function GET() {
  try {
    const { db, adminUsers } = readDb();
    
    // Save seeded users if initialized
    if (!db.admin_users || db.admin_users.length === 0) {
      writeDb(db);
    }

    // Return users without full secret hashes for safety, but with masked format preview
    const safeUsers = adminUsers.map(u => ({
      id: u.id,
      name: u.name,
      email: u.email,
      phone: u.phone,
      isHashed: true,
      createdAt: u.createdAt || new Date().toISOString(),
      updatedAt: u.updatedAt
    }));

    return NextResponse.json({ success: true, users: safeUsers });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch admin users' }, { status: 500 });
  }
}

// POST: Add a new admin user
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, password } = body;

    if (!name || !email || !password) {
      return NextResponse.json({ success: false, error: 'Name, email, and password are required' }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const { db, adminUsers } = readDb();

    // Check if email already exists
    const existing = adminUsers.find(u => u.email.trim().toLowerCase() === cleanEmail);
    if (existing) {
      return NextResponse.json({ success: false, error: 'An admin user with this email address already exists' }, { status: 409 });
    }

    const newUser = {
      id: Date.now().toString(),
      name: name.trim(),
      email: cleanEmail,
      phone: phone ? formatPhoneNumber(phone) : '',
      password: hashPassword(password),
      createdAt: new Date().toISOString()
    };

    adminUsers.push(newUser);
    db.admin_users = adminUsers;
    writeDb(db);

    return NextResponse.json({
      success: true,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        phone: newUser.phone,
        isHashed: true,
        createdAt: newUser.createdAt
      }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create admin user' }, { status: 500 });
  }
}

// PUT: Edit admin user or Reset password
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, email, phone, newPassword } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'Admin user ID is required' }, { status: 400 });
    }

    const { db, adminUsers } = readDb();
    const userIndex = adminUsers.findIndex(u => u.id === id);

    if (userIndex === -1) {
      return NextResponse.json({ success: false, error: 'Admin user not found' }, { status: 404 });
    }

    // Check email uniqueness if changing email
    if (email) {
      const cleanEmail = email.trim().toLowerCase();
      const duplicate = adminUsers.find(u => u.email.trim().toLowerCase() === cleanEmail && u.id !== id);
      if (duplicate) {
        return NextResponse.json({ success: false, error: 'Another admin user with this email address already exists' }, { status: 409 });
      }
      adminUsers[userIndex].email = cleanEmail;
    }

    if (name) adminUsers[userIndex].name = name.trim();
    if (phone !== undefined) adminUsers[userIndex].phone = phone ? formatPhoneNumber(phone) : '';

    if (newPassword && newPassword.trim().length >= 4) {
      adminUsers[userIndex].password = hashPassword(newPassword.trim());
    }

    adminUsers[userIndex].updatedAt = new Date().toISOString();
    db.admin_users = adminUsers;
    writeDb(db);

    return NextResponse.json({
      success: true,
      user: {
        id: adminUsers[userIndex].id,
        name: adminUsers[userIndex].name,
        email: adminUsers[userIndex].email,
        phone: adminUsers[userIndex].phone,
        isHashed: true,
        updatedAt: adminUsers[userIndex].updatedAt
      }
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to update admin user' }, { status: 500 });
  }
}

// DELETE: Remove admin user
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'Admin user ID is required' }, { status: 400 });
    }

    const { db, adminUsers } = readDb();

    if (adminUsers.length <= 1) {
      return NextResponse.json({ success: false, error: 'Cannot delete the only remaining admin user' }, { status: 400 });
    }

    const filtered = adminUsers.filter(u => u.id !== id);
    if (filtered.length === adminUsers.length) {
      return NextResponse.json({ success: false, error: 'Admin user not found' }, { status: 404 });
    }

    db.admin_users = filtered;
    writeDb(db);

    return NextResponse.json({ success: true, message: 'Admin user deleted successfully' });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to delete admin user' }, { status: 500 });
  }
}
