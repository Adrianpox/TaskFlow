import { http } from '@/shared/api/http';

import type { RegisterRequest, RegisterResponse } from '@/entities/user/model/register.types';

export async function register(dto: RegisterRequest): Promise<RegisterResponse> {
  const { data } = await http.post<RegisterResponse>('/auth/register', dto);

  return data;
}
