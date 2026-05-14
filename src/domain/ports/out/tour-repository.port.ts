import { Tour } from '../../entities/tour.entity.js';
import { TourTranslationData } from '../../entities/tour.entity.js';
import { TourAvailabilityData } from '../../entities/tour.entity.js';

export interface TourWithRelations {
  tour: Tour;
  translations: TourTranslationData[];
  availability: TourAvailabilityData[];
}

export abstract class TourRepositoryPort {
  abstract findPublished(filters: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    duration?: number;
  }): Promise<Tour[]>;

  abstract findBySlug(slug: string): Promise<Tour | null>;

  abstract findAll(): Promise<Tour[]>;

  abstract findById(id: string): Promise<Tour | null>;

  abstract create(data: {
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
    translation: TourTranslationData;
  }): Promise<Tour>;

  abstract update(
    id: string,
    data: {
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
    },
  ): Promise<Tour>;

  abstract delete(id: string): Promise<void>;

  abstract upsertTranslation(
    tourId: string,
    lang: string,
    data: {
      name?: string;
      shortDescription?: string;
      fullDescription?: string;
      meetingPoint?: string;
      metaTitle?: string;
      metaDescription?: string;
    },
  ): Promise<Tour>;

  abstract addAvailability(
    tourId: string,
    data: {
      date: Date;
      availableSeats: number;
      specialPrice?: number;
      status?: string;
    },
  ): Promise<TourAvailabilityData>;

  abstract updateAvailability(
    tourId: string,
    availabilityId: string,
    data: {
      availableSeats?: number;
      specialPrice?: number;
      status?: string;
    },
  ): Promise<TourAvailabilityData>;

  abstract deleteAvailability(tourId: string, availabilityId: string): Promise<void>;

  abstract findAvailabilityByTourId(tourId: string): Promise<TourAvailabilityData[]>;
}
