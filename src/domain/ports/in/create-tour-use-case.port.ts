import { TourAdminData } from '../../entities/tour.entity.js';

export interface CreateTourCommand {
  slug: string;
  category?: string;
  durationDays?: number;
  durationHours?: number;
  difficulty?: number;
  minGroupSize?: number;
  maxGroupSize?: number;
  pricePerPerson: number;
  discount3to5Pax?: number;
  discount6Plus?: number;
  bestSeasons?: string[];
  thumbnailUrl?: string;
  status?: string;
  translation: {
    language: string;
    name: string;
    shortDescription?: string;
    fullDescription?: string;
    meetingPoint?: string;
    metaTitle?: string;
    metaDescription?: string;
  };
}

export abstract class CreateTourUseCasePort {
  abstract execute(command: CreateTourCommand): Promise<TourAdminData>;
}
