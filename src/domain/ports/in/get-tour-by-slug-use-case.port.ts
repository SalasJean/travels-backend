import { TourPublicData } from '../../entities/tour.entity.js';
import { TourAvailabilityData } from '../../entities/tour.entity.js';

export interface GetTourBySlugResult {
  tour: TourPublicData;
  availability: TourAvailabilityData[];
}

export abstract class GetTourBySlugUseCasePort {
  abstract execute(slug: string, locale?: string): Promise<GetTourBySlugResult>;
}
