import { Injectable, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  RegisterUseCasePort,
  RegisterCommand,
  RegisterResult,
} from '../../../domain/ports/in/register-use-case.port.js';
import { AdminUserRepositoryPort } from '../../../domain/ports/out/admin-user-repository.port.js';
import { EncryptionServicePort } from '../../../domain/ports/out/encryption-service.port.js';
import { UserAlreadyExistsException } from '../../../domain/exceptions/domain.exception.js';
import { AdminUser } from '../../../domain/entities/admin-user.entity.js';
import { Email } from '../../../domain/value-objects/email.vo.js';
import { Password } from '../../../domain/value-objects/password.vo.js';
import { ADMIN_USER_REPOSITORY, ENCRYPTION_SERVICE } from '../../../shared/constants/tokens.js';

@Injectable()
export class RegisterUseCase extends RegisterUseCasePort {
  constructor(
    @Inject(ADMIN_USER_REPOSITORY)
    private readonly userRepository: AdminUserRepositoryPort,
    @Inject(ENCRYPTION_SERVICE)
    private readonly encryptionService: EncryptionServicePort,
    private readonly jwtService: JwtService,
  ) {
    super();
  }

  async execute(command: RegisterCommand): Promise<RegisterResult> {
    const email = new Email(command.email);
    const password = new Password(command.password);

    const existing = await this.userRepository.findByEmail(email.getValue());
    if (existing) {
      throw new UserAlreadyExistsException(email.getValue());
    }

    const passwordHash = await this.encryptionService.hash(password.getValue());
    const role = command.role ?? 'editor';

    const now = new Date();
    const user = new AdminUser(
      '',
      command.name,
      email,
      passwordHash,
      role,
      null,
      true,
      null,
      now,
      now,
    );

    const saved = await this.userRepository.save(user);

    const payload = {
      sub: saved.id,
      email: saved.email.getValue(),
      role: saved.role,
      type: 'admin',
    };

    const access_token = this.jwtService.sign(payload);

    return {
      access_token,
      user: {
        id: saved.id,
        name: saved.name,
        email: saved.email.getValue(),
        role: saved.role,
      },
    };
  }
}
