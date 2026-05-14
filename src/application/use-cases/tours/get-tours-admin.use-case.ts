import { Injectable, Inject } from '@nestjs/common';
import { GetToursAdminUseCasePort, GetToursAdminResult } from '../../../domain/ports/in/get-tours-admin-use-case.port.js';
import { TourRepositoryPort } from '../../../domain/ports/out/tour-repository.port.js';
import { TOUR_REPOSITORY } from '../../../shared/constants/tokens.js';

@Injectable()
export class GetToursAdminUseCase extends GetToursAdminUseCasePort {
  constructor(
    @Inject(TOUR_REPOSITORY)
    private readonly tourRepository: TourRepositoryPort,
  ) {
    super();
  }

  async execute(): Promise<GetToursAdminResult> {
    const tours = await this.tourRepository.findAll();
    return {
      tours: tours.map((t) => t.toAdmin()),
      total: tours.length,
    };
  }
}
