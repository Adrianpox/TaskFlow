import { http } from '@/shared/api/http';

import type { User } from '@/entities/user/model/user.types';

export async function getMe(): Promise<User> {
  const { data } = await http.get<User>('/auth/me');

  return data;
}
