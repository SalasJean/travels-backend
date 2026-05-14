export interface MeResult {
  id: string;
  name: string;
  email: string;
  role: string;
  avatarUrl: string | null;
  isActive: boolean;
  lastLoginAt: Date | null;
  createdAt: Date;
}

export abstract class MeUseCasePort {
  abstract execute(userId: string): Promise<MeResult>;
}
