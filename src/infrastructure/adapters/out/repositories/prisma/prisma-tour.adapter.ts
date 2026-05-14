import { Injectable } from '@nestjs/common';
import { TourRepositoryPort } from '../../../../../domain/ports/out/tour-repository.port.js';
import { Tour, TourTranslationData, TourAvailabilityData } from '../../../../../domain/entities/tour.entity.js';
import { PrismaService } from './prisma.service.js';
import { TourMapper } from './mappers/tour.mapper.js';

@Injectable()
export class PrismaTourAdapter implements TourRepositoryPort {
  constructor(private readonly prisma: PrismaService) {}

  async findPublished(filters: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    duration?: number;
  }): Promise<Tour[]> {
    const where: any = {
      status: { in: ['published', 'featured'] },
    };

    if (filters.category) {
      where.category = filters.category;
    }

    if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
      where.pricePerPerson = {};
      if (filters.minPrice !== undefined) {
        where.pricePerPerson.gte = filters.minPrice;
      }
      if (filters.maxPrice !== undefined) {
        where.pricePerPerson.lte = filters.maxPrice;
      }
    }

    if (filters.duration !== undefined) {
      where.durationDays = filters.duration;
    }

    const records = await this.prisma.tour.findMany({
      where,
      include: {
        translations: true,
        availability: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return records.map((r) => TourMapper.toDomain(r));
  }

  async findBySlug(slug: string): Promise<Tour | null> {
    const record = await this.prisma.tour.findUnique({
      where: { slug },
      include: {
        translations: true,
        availability: true,
      },
    });
    return record ? TourMapper.toDomain(record) : null;
  }

  async findAll(): Promise<Tour[]> {
    const records = await this.prisma.tour.findMany({
      include: {
        translations: true,
        availability: true,
      },
      orderBy: { createdAt: 'desc' },
    });
    return records.map((r) => TourMapper.toDomain(r));
  }

  async findById(id: string): Promise<Tour | null> {
    const record = await this.prisma.tour.findUnique({
      where: { id },
      include: {
        translations: true,
        availability: true,
      },
    });
    return record ? TourMapper.toDomain(record) : null;
  }

  async create(data: {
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
  }): Promise<Tour> {
    const record = await this.prisma.tour.create({
      data: {
        slug: data.slug,
        category: data.category,
        durationDays: data.durationDays,
        durationHours: data.durationHours,
        difficulty: data.difficulty,
        minGroupSize: data.minGroupSize ?? 1,
        maxGroupSize: data.maxGroupSize ?? 15,
        pricePerPerson: data.pricePerPerson,
        discount3to5Pax: data.discount3to5Pax ?? 10,
        discount6Plus: data.discount6Plus ?? 20,
        bestSeasons: data.bestSeasons ?? [],
        thumbnailUrl: data.thumbnailUrl,
        status: data.status ?? 'draft',
        translations: {
          create: {
            language: data.translation.language,
            name: data.translation.name,
            shortDescription: data.translation.shortDescription,
            fullDescription: data.translation.fullDescription,
            meetingPoint: data.translation.meetingPoint,
            metaTitle: data.translation.metaTitle,
            metaDescription: data.translation.metaDescription,
          },
        },
      },
      include: {
        translations: true,
        availability: true,
      },
    });
    return TourMapper.toDomain(record);
  }

  async update(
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
  ): Promise<Tour> {
    const record = await this.prisma.tour.update({
      where: { id },
      data: {
        ...(data.slug !== undefined && { slug: data.slug }),
        ...(data.category !== undefined && { category: data.category }),
        ...(data.durationDays !== undefined && { durationDays: data.durationDays }),
        ...(data.durationHours !== undefined && { durationHours: data.durationHours }),
        ...(data.difficulty !== undefined && { difficulty: data.difficulty }),
        ...(data.minGroupSize !== undefined && { minGroupSize: data.minGroupSize }),
        ...(data.maxGroupSize !== undefined && { maxGroupSize: data.maxGroupSize }),
        ...(data.pricePerPerson !== undefined && { pricePerPerson: data.pricePerPerson }),
        ...(data.discount3to5Pax !== undefined && { discount3to5Pax: data.discount3to5Pax }),
        ...(data.discount6Plus !== undefined && { discount6Plus: data.discount6Plus }),
        ...(data.bestSeasons !== undefined && { bestSeasons: data.bestSeasons }),
        ...(data.thumbnailUrl !== undefined && { thumbnailUrl: data.thumbnailUrl }),
        ...(data.status !== undefined && { status: data.status }),
      },
      include: {
        translations: true,
        availability: true,
      },
    });
    return TourMapper.toDomain(record);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.tour.delete({ where: { id } });
  }

  async upsertTranslation(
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
  ): Promise<Tour> {
    const existing = await this.prisma.tourTranslation.findUnique({
      where: { tourId_language: { tourId, language: lang } },
    });

    if (existing) {
      await this.prisma.tourTranslation.update({
        where: { id: existing.id },
        data,
      });
    } else {
      await this.prisma.tourTranslation.create({
        data: {
          tourId,
          language: lang,
          ...data,
        },
      });
    }

    return this.findById(tourId) as Promise<Tour>;
  }

  async addAvailability(
    tourId: string,
    data: {
      date: Date;
      availableSeats: number;
      specialPrice?: number;
      status?: string;
    },
  ): Promise<TourAvailabilityData> {
    const record = await this.prisma.tourAvailability.create({
      data: {
        tourId,
        date: data.date,
        availableSeats: data.availableSeats,
        specialPrice: data.specialPrice,
        status: data.status ?? 'available',
      },
    });
    return TourMapper.availabilityToData(record);
  }

  async updateAvailability(
    tourId: string,
    availabilityId: string,
    data: {
      availableSeats?: number;
      specialPrice?: number;
      status?: string;
    },
  ): Promise<TourAvailabilityData> {
    const record = await this.prisma.tourAvailability.update({
      where: { id: availabilityId },
      data,
    });
    return TourMapper.availabilityToData(record);
  }

  async deleteAvailability(tourId: string, availabilityId: string): Promise<void> {
    await this.prisma.tourAvailability.delete({
      where: { id: availabilityId },
    });
  }

  async findAvailabilityByTourId(tourId: string): Promise<TourAvailabilityData[]> {
    const records = await this.prisma.tourAvailability.findMany({
      where: { tourId },
    });
    return records.map((r) => TourMapper.availabilityToData(r));
  }
}
