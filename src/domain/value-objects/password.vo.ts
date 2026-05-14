import { DomainException } from '../exceptions/domain.exception.js';

export class Password {
  private readonly value: string;

  constructor(value: string) {
    if (!value) {
      throw new DomainException('Password cannot be empty');
    }
    if (value.length < 6) {
      throw new DomainException('Password must be at least 6 characters');
    }
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }
}
