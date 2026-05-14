export class DomainException extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainException';
  }
}

export class UserAlreadyExistsException extends DomainException {
  constructor(email: string) {
    super(`User with email ${email} already exists`);
    this.name = 'UserAlreadyExistsException';
  }
}

export class InvalidCredentialsException extends DomainException {
  constructor() {
    super('Invalid email or password');
    this.name = 'InvalidCredentialsException';
  }
}

export class UserInactiveException extends DomainException {
  constructor() {
    super('User account is inactive');
    this.name = 'UserInactiveException';
  }
}

export class UserNotFoundException extends DomainException {
  constructor(id: string) {
    super(`User with id ${id} not found`);
    this.name = 'UserNotFoundException';
  }
}

export class TourNotFoundException extends DomainException {
  constructor(identifier: string) {
    super(`Tour '${identifier}' not found`);
    this.name = 'TourNotFoundException';
  }
}

export class TourSlugAlreadyExistsException extends DomainException {
  constructor(slug: string) {
    super(`Tour with slug '${slug}' already exists`);
    this.name = 'TourSlugAlreadyExistsException';
  }
}

export class TourNotPublishedException extends DomainException {
  constructor(slug: string) {
    super(`Tour '${slug}' is not published`);
    this.name = 'TourNotPublishedException';
  }
}

export class AvailabilityDatePastException extends DomainException {
  constructor(date: string) {
    super(`Availability date '${date}' must be in the future`);
    this.name = 'AvailabilityDatePastException';
  }
}

export class AvailabilityDateTakenException extends DomainException {
  constructor(tourId: string, date: string) {
    super(`Tour '${tourId}' already has availability for date '${date}'`);
    this.name = 'AvailabilityDateTakenException';
  }
}
