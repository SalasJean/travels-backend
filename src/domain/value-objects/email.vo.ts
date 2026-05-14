import { DomainException } from '../exceptions/domain.exception.js';

export class Email {
  private readonly value: string;

  constructor(value: string) {
    if (!value || !value.trim()) {
      throw new DomainException('Email cannot be empty');
    }
    const trimmed = value.trim().toLowerCase();
    if (!Email.isValid(trimmed)) {
      throw new DomainException('Invalid email format');
    }
    this.value = trimmed;
  }

  private static isValid(email: string): boolean {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: Email): boolean {
    return this.value === other.value;
  }
}
