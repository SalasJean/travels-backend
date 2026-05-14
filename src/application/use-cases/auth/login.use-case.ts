import { Injectable, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  LoginUseCasePort,
  LoginCommand,
  LoginResult,
} from '../../../domain/ports/in/login-use-case.port.js';
import { AdminUserRepositoryPort } from '../../../domain/ports/out/admin-user-repository.port.js';
import { EncryptionServicePort } from '../../../domain/ports/out/encryption-service.port.js';
import {
  InvalidCredentialsException,
  UserInactiveException,
} from '../../../domain/exceptions/domain.exception.js';
import { ADMIN_USER_REPOSITORY, ENCRYPTION_SERVICE } from '../../../shared/constants/tokens.js';
import { AdminUser } from '../../../domain/entities/admin-user.entity.js';

@Injectable()
export class LoginUseCase extends LoginUseCasePort {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly userRepository: AdminUserRepositoryPort,
    @Inject(ENCRYPTION_SERVICE)
    private readonly encryptionService: EncryptionServicePort,
    private readonly jwtService: JwtService,
  ) {
    super();
  }

  async execute(command: LoginCommand): Promise<LoginResult> {
    const user = await this.userRepository.findByEmail(command.email);
    if (!user) {
      throw new InvalidCredentialsException();
    }

    if (!user.isActive) {
      throw new UserInactiveException();
    }

    const isPasswordValid = await this.encryptionService.compare(
      command.password,
      user.passwordHash,
    );
    if (!isPasswordValid) {
      throw new InvalidCredentialsException();
    }

    const updatedUser = new AdminUser(
      user.id,
      user.name,
      user.email,
      user.passwordHash,
      user.role,
      user.avatarUrl,
      user.isActive,
      new Date(),
      user.createdAt,
      new Date(),
    );

    await this.userRepository.update(updatedUser);

    const payload = {
      sub: user.id,
      email: user.email.getValue(),
      role: user.role,
      type: 'admin',
    };

    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email.getValue(),
        role: user.role,
      },
    };
  }
}
