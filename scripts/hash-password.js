// Usage: node scripts/hash-password.js "your-strong-password"
// Prints the value to store in admins.password_hash.
const { randomBytes, scryptSync } = require('crypto');

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.js "your-strong-password"');
  process.exit(1);
}

const salt = randomBytes(16).toString('hex');
const hash = scryptSync(password, salt, 64).toString('hex');
console.log(`scrypt$${salt}$${hash}`);
