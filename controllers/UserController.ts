import type { APIRequestContext } from '@playwright/test';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'ADMIN' | 'STUDENT';
}

export interface UserResponse {
  user: User;
}

export interface CreateUserData {
  name: string;
  email: string;
  password: string;
}

export class UserController {
  request: APIRequestContext;
  baseURL: string;

  constructor(request: APIRequestContext, baseURL: string) {
    this.request = request;
    this.baseURL = baseURL;
  }

  async createUser(data: CreateUserData): Promise<UserResponse> {
    const response = await this.request.post('/api/auth/sign-up', {
      headers: { Origin: this.baseURL },
      data,
      failOnStatusCode: true,
    });
    return (await response.json()) as UserResponse;
  }

  async loginAsUser(email: string, password: string): Promise<string> {
    const response = await this.request.post('/api/auth/sign-in', {
      headers: { Origin: this.baseURL },
      data: { email, password },
      failOnStatusCode: true,
    });

    const sessionCookie = response
      .headersArray()
      .find(
        (header) =>
          header.name.toLowerCase() === 'set-cookie' &&
          header.value.startsWith('dojo_session='),
      );

    if (!sessionCookie) {
      throw new Error('dojo_session cookie not found in sign-in response');
    }

    return sessionCookie.value;
  }
}
