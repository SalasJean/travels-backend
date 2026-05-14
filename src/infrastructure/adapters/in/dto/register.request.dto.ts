import { IsString, IsEmail, MinLength, IsOptional, IsIn } from 'class-validator';

export class RegisterRequestDto {
  @IsString()
  @MinLength(2, { message: 'Name must be at least 2 characters' })
  name: string;

  @IsEmail({}, { message: 'Invalid email format' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;

  @IsOptional()
  @IsIn(['super_admin', 'editor', 'viewer'], { message: 'Invalid role' })
  role?: string;
}
