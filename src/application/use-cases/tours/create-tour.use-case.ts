import { Injectable, Inject } from '@nestjs/common';
import { CreateTourUseCasePort, CreateTourCommand } from '../../../domain/ports/in/create-tour-use-case.port.js';
import { TourRepositoryPort } from '../../../domain/ports/out/tour-repository.port.js';
import { TourSlugAlreadyExistsException } from '../../../domain/exceptions/domain.exception.js';
import { TOUR_REPOSITORY } from '../../../shared/constants/tokens.js';
import { TourAdminData } from '../../../domain/entities/tour.entity.js';

@Injectable()
export class CreateTourUseCase extends CreateTourUseCasePort {
  constructor(
    @Inject(TOUR_REPOSITORY)
    private readonly tourRepository: TourRepositoryPort,
  ) {
    super();
  }

  async execute(command: CreateTourCommand): Promise<TourAdminData> {
    const existing = await this.tourRepository.findBySlug(command.slug);
    if (existing) {
      throw new TourSlugAlreadyExistsException(command.slug);
    }

    const tour = await this.tourRepository.create({
      slug: command.slug,
      category: command.category,
      durationDays: command.durationDays,
      durationHours: command.durationHours,
      difficulty: command.difficulty,
      minGroupSize: command.minGroupSize,
      maxGroupSize: command.maxGroupSize,
      pricePerPerson: command.pricePerPerson,
      discount3to5Pax: command.discount3to5Pax,
      discount6Plus: command.discount6Plus,
      bestSeasons: command.bestSeasons,
      thumbnailUrl: command.thumbnailUrl,
      status: command.status,
      translation: {
        language: command.translation.language,
        name: command.translation.name,
        shortDescription: command.translation.shortDescription ?? null,
        fullDescription: command.translation.fullDescription ?? null,
        meetingPoint: command.translation.meetingPoint ?? null,
        metaTitle: command.translation.metaTitle ?? null,
        metaDescription: command.translation.metaDescription ?? null,
      },
    });

    return tour.toAdmin();
  }
}
