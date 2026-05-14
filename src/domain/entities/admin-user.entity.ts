import { Email } from '../value-objects/email.vo.js';

export class AdminUser {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: Email,
    public readonly passwordHash: string,
    public readonly role: string,
    public readonly avatarUrl: string | null,
    public readonly isActive: boolean,
    public readonly lastLoginAt: Date | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  isSuperAdmin(): boolean {
    return this.role === 'super_admin';
  }

  isEditor(): boolean {
    return this.role === 'editor';
  }

  isViewer(): boolean {
    return this.role === 'viewer';
  }
}
