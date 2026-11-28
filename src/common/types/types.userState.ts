export type Role = 'admin' | 'customer';

export type User = {
  userId: string;
  email: string;
  role: Role;
};

export type Profile = User & {
  name: string | null;
  address: string | null;
  phoneno: string | null;
};

export type ProfileFields = {
  name: string;
  address: string;
  phoneno: string;
};

export type AuthState = {
  user: User | null;
  setUser: (user: User) => void;
  clearSession: () => void;
};