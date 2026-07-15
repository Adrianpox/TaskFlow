import { removeAccessToken } from '@/shared/lib/token';

export function logout() {
  removeAccessToken();

  window.location.href = '/login';
}
