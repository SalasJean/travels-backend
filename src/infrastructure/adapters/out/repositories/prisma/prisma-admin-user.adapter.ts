import { Injectable } from '@nestjs/common';
import { AdminUserRepositoryPort } from '../../../../../domain/ports/out/admin-user-repository.port.js';
import { AdminUser } from '../../../../../domain/entities/admin-user.entity.js';
import { PrismaService } from './prisma.service.js';
import { AdminUserMapper } from './mappers/admin-user.mapper.js';

@Injectable()
export class PrismaAdminUserAdapter implements AdminUserRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async findByEmail(email: string): Promise<AdminUser | null> {
    const record = await this.prisma.adminUser.findUnique({
      where: { email },
    });
    return record ? AdminUserMapper.toDomain(record) : null;
  }

  async findById(id: string): Promise<AdminUser | null> {
    const record = await this.prisma.adminUser.findUnique({
      where: { id },
    });
    return record ? AdminUserMapper.toDomain(record) : null;
  }

  async save(user: AdminUser): Promise<AdminUser> {
    const data = AdminUserMapper.toPrismaCreate(user);
    const record = await this.prisma.adminUser.create({ data });
    return AdminUserMapper.toDomain(record);
  }

  async update(user: AdminUser): Promise<AdminUser> {
    const data = AdminUserMapper.toPrismaUpdate(user);
    const record = await this.prisma.adminUser.update({
      where: { id: user.id },
      data,
    });
    return AdminUserMapper.toDomain(record);
  }
}
