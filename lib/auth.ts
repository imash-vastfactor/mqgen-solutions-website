import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string; // stored as salt:hash
  createdAt?: string;
  updatedAt?: string;
}

/**
 * Hash a plain password with a random 16-byte salt using pbkdf2.
 * Returns format "salt:hash"
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

/**
 * Verify a plain password against stored "salt:hash" or legacy plain string.
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash) return false;
  
  // Support legacy unhashed password fallback if any
  if (!storedHash.includes(':')) {
    return password === storedHash;
  }
  
  const [salt, originalHash] = storedHash.split(':');
  if (!salt || !originalHash) return false;

  const hash = crypto.pbkdf2Sync(password, salt, 10000, 64, 'sha512').toString('hex');
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(originalHash, 'hex'));
}

const DB_PATH = path.join(process.cwd(), 'data', 'db.json');

/**
 * Reads DB and returns admin_users array.
 * If admin_users doesn't exist or is empty, creates a default admin user and saves to db.json.
 */
export function getOrSeedAdminUsers(dbData?: any): { db: any; adminUsers: AdminUser[] } {
  let db = dbData;
  if (!db) {
    try {
      db = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
    } catch {
      db = {};
    }
  }

  let adminUsers: AdminUser[] = db.admin_users || [];

  // Migration from old db.admin object if present
  if (adminUsers.length === 0 && db.admin && db.admin.email && db.admin.email !== '[EMAIL_ADDRESS]') {
    adminUsers.push({
      id: '1',
      name: 'Primary Admin',
      email: db.admin.email,
      phone: '+1(678)-451-8121',
      password: db.admin.password?.includes(':') ? db.admin.password : hashPassword(db.admin.password || 'mqgen@admin2026'),
      createdAt: new Date().toISOString()
    });
  }

  // Fallback default admin if still empty
  if (adminUsers.length === 0) {
    adminUsers.push({
      id: '1',
      name: 'MQGen Administrator',
      email: 'mqgenadmin@gmail.com',
      phone: '+1(678)-451-8121',
      password: hashPassword('mqgen@admin2026'),
      createdAt: new Date().toISOString()
    });
  }

  // Ensure db has admin_users
  db.admin_users = adminUsers;

  return { db, adminUsers };
}
