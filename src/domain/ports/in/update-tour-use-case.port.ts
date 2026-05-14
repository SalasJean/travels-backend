import { TourAdminData } from '../../entities/tour.entity.js';

export interface UpdateTourCommand {
  slug?: string;
  category?: string;
  durationDays?: number;
  durationHours?: number;
  difficulty?: number;
  minGroupSize?: number;
  maxGroupSize?: number;
  pricePerPerson?: number;
  discount3to5Pax?: number;
  discount6Plus?: number;
  bestSeasons?: string[];
  thumbnailUrl?: string;
  status?: string;
}

export abstract class UpdateTourUseCasePort {
  abstract execute(id: string, command: UpdateTourCommand): Promise<TourAdminData>;
}
