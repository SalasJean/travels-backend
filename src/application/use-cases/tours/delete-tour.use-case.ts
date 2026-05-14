import { Injectable, Inject } from '@nestjs/common';
import { DeleteTourUseCasePort } from '../../../domain/ports/in/delete-tour-use-case.port.js';
import { TourRepositoryPort } from '../../../domain/ports/out/tour-repository.port.js';
import { TourNotFoundException } from '../../../domain/exceptions/domain.exception.js';
import { TOUR_REPOSITORY } from '../../../shared/constants/tokens.js';

@Injectable()
export class DeleteTourUseCase extends DeleteTourUseCasePort {
  constructor(
    @Inject(TOUR_REPOSITORY)
    private readonly tourRepository: TourRepositoryPort,
  ) {
    super();
  }

  async execute(id: string): Promise<void> {
    const existing = await this.tourRepository.findById(id);
    if (!existing) {
      throw new TourNotFoundException(id);
    }
    await this.tourRepository.delete(id);
  }
}
