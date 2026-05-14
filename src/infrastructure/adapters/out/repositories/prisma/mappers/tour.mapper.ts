import { Tour, TourTranslationData, TourAvailabilityData } from '../../../../../../domain/entities/tour.entity.js';
import { Tour as PrismaTour, TourTranslation as PrismaTranslation, TourAvailability as PrismaAvailability } from '@prisma/client';
import { Prisma } from '@prisma/client';

export class TourMapper {
  static toDomain(
    prisma: PrismaTour & {
      translations?: PrismaTranslation[];
      availability?: PrismaAvailability[];
    },
  ): Tour {
    const translations: TourTranslationData[] = (prisma.translations ?? []).map(
      (t: PrismaTranslation) => ({
        id: t.id,
        language: t.language,
        name: t.name ?? '',
        shortDescription: t.shortDescription,
        fullDescription: t.fullDescription,
        meetingPoint: t.meetingPoint,
        metaTitle: t.metaTitle,
        metaDescription: t.metaDescription,
      }),
    );

    const availability: TourAvailabilityData[] = (prisma.availability ?? []).map(
      (a: PrismaAvailability) => ({
        id: a.id,
        date: a.date,
        availableSeats: a.availableSeats,
        bookedSeats: a.bookedSeats,
        specialPrice: a.specialPrice ? Number(a.specialPrice) : null,
        status: a.status,
      }),
    );

    return new Tour(
      prisma.id,
      prisma.slug,
      prisma.category,
      prisma.durationDays,
      prisma.durationHours,
      prisma.difficulty,
      prisma.minGroupSize,
      prisma.maxGroupSize,
      Number(prisma.pricePerPerson),
      Number(prisma.discount3to5Pax),
      Number(prisma.discount6Plus),
      prisma.bestSeasons,
      prisma.thumbnailUrl,
      prisma.status,
      prisma.totalBookings,
      Number(prisma.totalRevenue),
      Number(prisma.avgRating),
      prisma.createdAt,
      prisma.updatedAt,
      translations,
      availability,
    );
  }

  static availabilityToData(a: PrismaAvailability): TourAvailabilityData {
    return {
      id: a.id,
      date: a.date,
      availableSeats: a.availableSeats,
      bookedSeats: a.bookedSeats,
      specialPrice: a.specialPrice ? Number(a.specialPrice) : null,
      status: a.status,
    };
  }
}
