import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaService } from './adapters/out/repositories/prisma/prisma.service.js';
import { PrismaAdminUserAdapter } from './adapters/out/repositories/prisma/prisma-admin-user.adapter.js';
import { BcryptEncryptionAdapter } from './adapters/out/encryption/bcrypt-encryption.adapter.js';
import { AuthController } from './adapters/in/controllers/auth.controller.js';
import { LoginUseCase } from '../application/use-cases/auth/login.use-case.js';
import { RegisterUseCase } from '../application/use-cases/auth/register.use-case.js';
import { MeUseCase } from '../application/use-cases/auth/me.use-case.js';
import { JwtStrategy } from './strategies/jwt.strategy.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';
import { RolesGuard } from './guards/roles.guard.js';
import { ADMIN_USER_REPOSITORY, ENCRYPTION_SERVICE, TOUR_REPOSITORY } from '../shared/constants/tokens.js';

import { ToursPublicController } from './adapters/in/controllers/tours-public.controller.js';
import { ToursAdminController } from './adapters/in/controllers/tours-admin.controller.js';
import { PrismaTourAdapter } from './adapters/out/repositories/prisma/prisma-tour.adapter.js';
import { GetToursUseCase } from '../application/use-cases/tours/get-tours.use-case.js';
import { GetTourBySlugUseCase } from '../application/use-cases/tours/get-tour-by-slug.use-case.js';
import { GetToursAdminUseCase } from '../application/use-cases/tours/get-tours-admin.use-case.js';
import { CreateTourUseCase } from '../application/use-cases/tours/create-tour.use-case.js';
import { UpdateTourUseCase } from '../application/use-cases/tours/update-tour.use-case.js';
import { DeleteTourUseCase } from '../application/use-cases/tours/delete-tour.use-case.js';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET ?? 'travels_academic_secret_2026',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AuthController, ToursPublicController, ToursAdminController],
  providers: [
    PrismaService,
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
    {
      provide: ADMIN_USER_REPOSITORY,
      useClass: PrismaAdminUserAdapter,
    },
    {
      provide: ENCRYPTION_SERVICE,
      useClass: BcryptEncryptionAdapter,
    },
    {
      provide: TOUR_REPOSITORY,
      useClass: PrismaTourAdapter,
    },
    LoginUseCase,
    RegisterUseCase,
    MeUseCase,
    GetToursUseCase,
    GetTourBySlugUseCase,
    GetToursAdminUseCase,
    CreateTourUseCase,
    UpdateTourUseCase,
    DeleteTourUseCase,
    PrismaTourAdapter,
  ],
  exports: [PrismaService, JwtAuthGuard, RolesGuard],
})
export class InfrastructureModule {}
