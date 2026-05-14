import { Injectable, Inject } from '@nestjs/common';
import { UpdateTourUseCasePort, UpdateTourCommand } from '../../../domain/ports/in/update-tour-use-case.port.js';
import { TourRepositoryPort } from '../../../domain/ports/out/tour-repository.port.js';
import { TourNotFoundException, TourSlugAlreadyExistsException } from '../../../domain/exceptions/domain.exception.js';
import { TOUR_REPOSITORY } from '../../../shared/constants/tokens.js';
import { TourAdminData } from '../../../domain/entities/tour.entity.js';

@Injectable()
export class UpdateTourUseCase extends UpdateTourUseCasePort {
  constructor(
    @Inject(TOUR_REPOSITORY)
    private readonly tourRepository: TourRepositoryPort,
  ) {
    super();
  }

  async execute(id: string, command: UpdateTourCommand): Promise<TourAdminData> {
    const existing = await this.tourRepository.findById(id);
    if (!existing) {
      throw new TourNotFoundException(id);
    }

    if (command.slug && command.slug !== existing.slug) {
      const slugCheck = await this.tourRepository.findBySlug(command.slug);
      if (slugCheck) {
        throw new TourSlugAlreadyExistsException(command.slug);
      }
    }

    const tour = await this.tourRepository.update(id, {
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
    });

    return tour.toAdmin();
  }
}
