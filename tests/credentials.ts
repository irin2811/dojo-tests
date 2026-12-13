function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Environment variable ${name} is not set. Check your .env file or CI secrets.`);
  }

  return value;
}

export const STUDENT_EMAIL = requireEnv('STUDENT_EMAIL');
export const STUDENT_PASSWORD = requireEnv('STUDENT_PASSWORD');
export const ADMIN_EMAIL = requireEnv('ADMIN_EMAIL');
export const ADMIN_PASSWORD = requireEnv('ADMIN_PASSWORD');
