import { AdminUser } from '../../entities/admin-user.entity';

export abstract class AdminUserRepositoryPort {
  abstract findByEmail(email: string): Promise<AdminUser | null>;
  abstract findById(id: string): Promise<AdminUser | null>;
  abstract save(user: AdminUser): Promise<AdminUser>;
  abstract update(user: AdminUser): Promise<AdminUser>;
}
