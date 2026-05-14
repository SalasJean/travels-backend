import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { LoginUseCase } from '../../../../application/use-cases/auth/login.use-case.js';
import { RegisterUseCase } from '../../../../application/use-cases/auth/register.use-case.js';
import { MeUseCase } from '../../../../application/use-cases/auth/me.use-case.js';
import { LoginRequestDto } from '../dto/login.request.dto.js';
import { RegisterRequestDto } from '../dto/register.request.dto.js';
import { JwtAuthGuard } from '../../../guards/jwt-auth.guard.js';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly loginUseCase: LoginUseCase,
    private readonly registerUseCase: RegisterUseCase,
    private readonly meUseCase: MeUseCase,
  ) {}

  @Post('login')
  async login(@Body() dto: LoginRequestDto) {
    return this.loginUseCase.execute({
      email: dto.email,
      password: dto.password,
    });
  }

  @Post('register')
  async register(@Body() dto: RegisterRequestDto) {
    return this.registerUseCase.execute({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      role: dto.role,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async me(@Request() req) {
    const userId = req.user.sub;
    return this.meUseCase.execute(userId);
  }
}
