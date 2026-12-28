import { SignJWT, jwtVerify } from 'jose';

const secretKey = process.env.JWT_SECRET;
if (!secretKey) {
  throw new Error('JWT_SECRET environment variable is not set. Please configure it before starting the server.');
}
const encodedKey = new TextEncoder().encode(secretKey);

export async function signToken(payload: any) {
  return new SignJWT({ ...payload, type: 'admin' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('1d')
    .sign(encodedKey);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, encodedKey);
    // Admin tokens only. Legacy admin tokens (pre-type) pass only with an
    // admin/editor role + email; client tokens never do.
    if (payload.type === 'client') return null;
    if (payload.type !== undefined && payload.type !== 'admin') return null;
    if (payload.role !== 'admin' && payload.role !== 'editor') return null;
    if (typeof payload.email !== 'string' || !payload.email) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getTokenFromRequest(req: Request): string | null {
  const cookie = (req as any).cookies?.get?.("admin_token")?.value;
  if (cookie) return cookie;
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7);
  return null;
}

export async function signClientToken(payload: any) {
  return new SignJWT({ ...payload, type: 'client' })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30d')
    .sign(encodedKey);
}

export async function verifyClientToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, encodedKey);
    if (payload.type !== 'client' || !payload.clientId) return null;
    return payload;
  } catch {
    return null;
  }
}

export function getClientTokenFromRequest(req: Request): string | null {
  const cookie = (req as any).cookies?.get?.("client_token")?.value;
  if (cookie) return cookie;
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer ")) return auth.slice(7);
  return null;
}
