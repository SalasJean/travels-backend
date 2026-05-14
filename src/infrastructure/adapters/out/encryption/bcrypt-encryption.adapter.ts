import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { EncryptionServicePort } from '../../../../domain/ports/out/encryption-service.port.js';

@Injectable()
export class BcryptEncryptionAdapter implements EncryptionServicePort {
  async hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, 10);
  }

  async compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}
