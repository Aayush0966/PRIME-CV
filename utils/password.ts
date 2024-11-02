import * as bcrypt from 'bcryptjs'

const SALT_ROUNDS = 10

/**
 * Hashes a password string using bcrypt
 * @param password - The plain text password to hash
 * @returns The salted and hashed password
 */
export async function saltAndHashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(SALT_ROUNDS)
  return bcrypt.hash(password, salt)
}

/**
 * Compares a plain text password against a hashed password
 * @param password - The plain text password to check
 * @param hash - The hashed password to compare against
 * @returns Boolean indicating if the passwords match
 */
export async function comparePasswords(password: string, hash: string): Promise<boolean> {
  console.log('Comparing passwords:', password, hash);
  return bcrypt.compare(password, hash)
} 