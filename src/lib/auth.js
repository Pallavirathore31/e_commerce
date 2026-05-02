import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const DEFAULT_TOKEN_TTL_SECONDS = 60 * 60 * 8; // 8 hours

export async function hashPassword(plain) {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(plain, salt);
}

export async function verifyPassword(plain, hash) {
  return bcrypt.compare(plain, hash);
}

export function signJwt(payload, options = {}) {
  const { JWT_SECRET, JWT_EXPIRES_IN } = process.env;
  if (!JWT_SECRET) throw new Error("Missing JWT_SECRET env var");
  const expiresIn = options.expiresIn || JWT_EXPIRES_IN || DEFAULT_TOKEN_TTL_SECONDS;
  return jwt.sign(payload, JWT_SECRET, { expiresIn });
}

export function verifyJwt(token) {
  const { JWT_SECRET } = process.env;
  if (!JWT_SECRET) throw new Error("Missing JWT_SECRET env var");
  return jwt.verify(token, JWT_SECRET);
}


