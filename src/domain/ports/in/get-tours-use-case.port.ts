import { TourPublicData } from '../../entities/tour.entity.js';

export interface GetToursFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  duration?: number;
  locale?: string;
}

export interface GetToursResult {
  tours: TourPublicData[];
  total: number;
}

export abstract class GetToursUseCasePort {
  abstract execute(filters: GetToursFilters): Promise<GetToursResult>;
}
