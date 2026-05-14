export interface LoginCommand {
  email: string;
  password: string;
}

export interface LoginResult {
  access_token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export abstract class LoginUseCasePort {
  abstract execute(command: LoginCommand): Promise<LoginResult>;
}
