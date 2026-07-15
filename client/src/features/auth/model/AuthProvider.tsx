import type { ReactNode } from 'react';

import { useMe } from '@/features/auth/api/useMe';

import { AuthContext } from './AuthContext';

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const { data, isLoading } = useMe();

  return (
    <AuthContext.Provider
      value={{
        user: data ?? null,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
