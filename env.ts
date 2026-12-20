import dotenv from 'dotenv';
import path from 'path';

// Завантажуємо .env тут, а не в playwright.config.ts: так змінні доступні
// будь-якому файлу, що імпортує env.ts, незалежно від порядку імпортів.
dotenv.config({ path: path.resolve(__dirname, '.env') });

function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(
      `Environment variable ${name} is not set. Check your .env file or CI secrets.`,
    );
  }

  return value;
}

// Адреса застосунку під тестом
export const BASE_URL = 'http://127.0.0.1:3106';

// Облікові дані користувачів із seed — обов'язкові
export const STUDENT_EMAIL = requireEnv('STUDENT_EMAIL');
export const STUDENT_PASSWORD = requireEnv('STUDENT_PASSWORD');
export const ADMIN_EMAIL = requireEnv('ADMIN_EMAIL');
export const ADMIN_PASSWORD = requireEnv('ADMIN_PASSWORD');

// Пароль для нових користувачів, яких створюють тести — необов'язковий
export const DEFAULT_PASSWORD = process.env.TEST_USER_PASSWORD || 'password123';
