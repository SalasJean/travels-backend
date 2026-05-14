import { Injectable, Inject } from '@nestjs/common';
import { GetTourBySlugUseCasePort, GetTourBySlugResult } from '../../../domain/ports/in/get-tour-by-slug-use-case.port.js';
import { TourRepositoryPort } from '../../../domain/ports/out/tour-repository.port.js';
import { TourNotFoundException } from '../../../domain/exceptions/domain.exception.js';
import { TOUR_REPOSITORY } from '../../../shared/constants/tokens.js';

@Injectable()
export class GetTourBySlugUseCase extends GetTourBySlugUseCasePort {
  constructor(
    @Inject(TOUR_REPOSITORY)
    private readonly tourRepository: TourRepositoryPort,
  ) {
    super();
  }

  async execute(slug: string, locale: string = 'es'): Promise<GetTourBySlugResult> {
    const tour = await this.tourRepository.findBySlug(slug);
    if (!tour) {
      throw new TourNotFoundException(slug);
    }
    if (!tour.isPublished()) {
      throw new TourNotFoundException(slug);
    }

    const availability = await this.tourRepository.findAvailabilityByTourId(tour.id);
    const now = new Date();
    const futureAvailability = availability
      .filter((a) => new Date(a.date) >= now && a.status !== 'full' && a.status !== 'blocked')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 5);

    return {
      tour: tour.toPublic(locale),
      availability: futureAvailability,
    };
  }
}
