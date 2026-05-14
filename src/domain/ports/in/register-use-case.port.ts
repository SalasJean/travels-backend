export interface RegisterCommand {
  name: string;
  email: string;
  password: string;
  role?: string;
}

export interface RegisterResult {
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export abstract class RegisterUseCasePort {
  abstract execute(command: RegisterCommand): Promise<RegisterResult>;
}
