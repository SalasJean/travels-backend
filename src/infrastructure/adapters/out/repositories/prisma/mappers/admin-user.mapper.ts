import { AdminUser } from '../../../../../../domain/entities/admin-user.entity.js';
import { Email } from '../../../../../../domain/value-objects/email.vo.js';
import { AdminUser as PrismaAdminUserModel } from '@prisma/client';

export class AdminUserMapper {
  static toDomain(prisma: PrismaAdminUserModel): AdminUser {
    return new AdminUser(
      prisma.id,
      prisma.name,
      new Email(prisma.email),
      prisma.passwordHash,
      prisma.role,
      prisma.avatarUrl,
      prisma.isActive,
      prisma.lastLoginAt,
      prisma.createdAt,
      prisma.updatedAt,
    );
  }

  static toPrismaCreate(domain: AdminUser) {
    return {
      name: domain.name,
      email: domain.email.getValue(),
      passwordHash: domain.passwordHash,
      role: domain.role,
      avatarUrl: domain.avatarUrl,
      isActive: domain.isActive,
      lastLoginAt: domain.lastLoginAt,
    };
  }

  static toPrismaUpdate(domain: AdminUser) {
    return {
      name: domain.name,
      email: domain.email.getValue(),
      passwordHash: domain.passwordHash,
      role: domain.role,
      avatarUrl: domain.avatarUrl,
      isActive: domain.isActive,
      lastLoginAt: domain.lastLoginAt,
    };
  }
}
