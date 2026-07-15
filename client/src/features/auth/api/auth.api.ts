import { http } from '@/shared/api/http';

import type { LoginRequest, LoginResponse } from '@/entities/user/model/auth.types';

export async function login(dto: LoginRequest): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>('/auth/login', dto);

  return data;
}
