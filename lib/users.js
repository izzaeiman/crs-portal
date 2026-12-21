// lib/users.js - demo accounts (an in-memory stand-in for a users table)
import { scryptSync, timingSafeEqual } from 'node:crypto';

const SALT = 'crs-demo-salt';
const hash = password => scryptSync(password, SALT, 32).toString('hex');

// Passwords are only stored as scrypt hashes. Demo credentials are listed in README.md.
export const users = [
  { id: 'u1', name: 'Hina Malik', email: 'admin@crs.test', role: 'admin', phone: '0300-1112223',
    passwordHash: 'bf0f9304ab66202f5861fb71e7968b0febdd7f60c410902bee662c2bb3ec332f' },
  { id: 'u2', name: 'Ali Raza', email: 'student@crs.test', role: 'student', phone: '0301-4445556',
    passwordHash: '4a76e8c18ffb272491fbbdaff1707d3278b2c579c22be6fc05641b1d8e007266' },
  { id: 'u3', name: 'Sara Ahmed', email: 'sara@crs.test', role: 'student', phone: '0302-7778889',
    passwordHash: '4b0ad9cb12d8653b9b0a3455adfccffef17c4f4515f399495303bf465dc91f52' },
];

export function findUserByEmail(email) {
  return users.find(u => u.email === String(email).trim().toLowerCase()) ?? null;
}

export function checkPassword(user, password) {
  if (!user?.passwordHash) return false;
  const a = Buffer.from(hash(String(password)), 'hex');
  const b = Buffer.from(user.passwordHash, 'hex');
  return a.length === b.length && timingSafeEqual(a, b);
}

export function publicUser({ passwordHash, ...rest }) {
  return rest;
}
