import { Injectable, Inject } from '@nestjs/common';
import {
  MeUseCasePort,
  MeResult,
} from '../../../domain/ports/in/me-use-case.port.js';
import { AdminUserRepositoryPort } from '../../../domain/ports/out/admin-user-repository.port.js';
import { UserNotFoundException } from '../../../domain/exceptions/domain.exception.js';
import { ADMIN_USER_REPOSITORY } from '../../../shared/constants/tokens.js';

@Injectable()
export class MeUseCase extends MeUseCasePort {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly userRepository: AdminUserRepositoryPort,
  ) {
    super();
  }

  async execute(userId: string): Promise<MeResult> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new UserNotFoundException(userId);
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email.getValue(),
      role: user.role,
      avatarUrl: user.avatarUrl,
      isActive: user.isActive,
      lastLoginAt: user.lastLoginAt,
      createdAt: user.createdAt,
    };
  }
}
