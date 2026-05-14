import { Injectable, Inject } from '@nestjs/common';
import { GetToursUseCasePort, GetToursFilters, GetToursResult } from '../../../domain/ports/in/get-tours-use-case.port.js';
import { TourRepositoryPort } from '../../../domain/ports/out/tour-repository.port.js';
import { TOUR_REPOSITORY } from '../../../shared/constants/tokens.js';

@Injectable()
export class GetToursUseCase extends GetToursUseCasePort {
  constructor(
    @Inject(TOUR_REPOSITORY)
    private readonly tourRepository: TourRepositoryPort,
  ) {
    super();
  }

  async execute(filters: GetToursFilters): Promise<GetToursResult> {
    const locale = filters.locale ?? 'es';
    const tours = await this.tourRepository.findPublished({
      category: filters.category,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      duration: filters.duration,
    });

    return {
      tours: tours.map((t) => t.toPublic(locale)),
      total: tours.length,
    };
  }
}
