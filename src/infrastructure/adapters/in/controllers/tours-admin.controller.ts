import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Request,
} from '@nestjs/common';
import { GetToursAdminUseCase } from '../../../../application/use-cases/tours/get-tours-admin.use-case.js';
import { GetTourBySlugUseCase } from '../../../../application/use-cases/tours/get-tour-by-slug.use-case.js';
import { CreateTourUseCase } from '../../../../application/use-cases/tours/create-tour.use-case.js';
import { UpdateTourUseCase } from '../../../../application/use-cases/tours/update-tour.use-case.js';
import { DeleteTourUseCase } from '../../../../application/use-cases/tours/delete-tour.use-case.js';
import { CreateTourDto } from '../dto/tours/create-tour.dto.js';
import { UpdateTourDto } from '../dto/tours/update-tour.dto.js';
import { CreateAvailabilityDto, UpdateAvailabilityDto } from '../dto/tours/create-availability.dto.js';
import { PrismaTourAdapter } from '../../out/repositories/prisma/prisma-tour.adapter.js';
import { JwtAuthGuard } from '../../../guards/jwt-auth.guard.js';
import { AvailabilityDatePastException, TourNotFoundException } from '../../../../domain/exceptions/domain.exception.js';

@Controller('admin/tours')
@UseGuards(JwtAuthGuard)
export class ToursAdminController {
  constructor(
    private readonly getToursAdminUseCase: GetToursAdminUseCase,
    private readonly getTourBySlugUseCase: GetTourBySlugUseCase,
    private readonly createTourUseCase: CreateTourUseCase,
    private readonly updateTourUseCase: UpdateTourUseCase,
    private readonly deleteTourUseCase: DeleteTourUseCase,
    private readonly tourAdapter: PrismaTourAdapter,
  ) {}

  @Get()
  async getAll() {
    return this.getToursAdminUseCase.execute();
  }

  @Post()
  async create(@Body() dto: CreateTourDto) {
    return this.createTourUseCase.execute({
      slug: dto.slug,
      category: dto.category,
      durationDays: dto.durationDays,
      durationHours: dto.durationHours,
      difficulty: dto.difficulty,
      minGroupSize: dto.minGroupSize,
      maxGroupSize: dto.maxGroupSize,
      pricePerPerson: dto.pricePerPerson,
      discount3to5Pax: dto.discount3to5Pax,
      discount6Plus: dto.discount6Plus,
      bestSeasons: dto.bestSeasons,
      thumbnailUrl: dto.thumbnailUrl,
      status: dto.status,
      translation: {
        language: dto.translation.language,
        name: dto.translation.name,
        shortDescription: dto.translation.shortDescription,
        fullDescription: dto.translation.fullDescription,
        meetingPoint: dto.translation.meetingPoint,
        metaTitle: dto.translation.metaTitle,
        metaDescription: dto.translation.metaDescription,
      },
    });
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: UpdateTourDto) {
    return this.updateTourUseCase.execute(id, {
      slug: dto.slug,
      category: dto.category,
      durationDays: dto.durationDays,
      durationHours: dto.durationHours,
      difficulty: dto.difficulty,
      minGroupSize: dto.minGroupSize,
      maxGroupSize: dto.maxGroupSize,
      pricePerPerson: dto.pricePerPerson,
      discount3to5Pax: dto.discount3to5Pax,
      discount6Plus: dto.discount6Plus,
      bestSeasons: dto.bestSeasons,
      thumbnailUrl: dto.thumbnailUrl,
      status: dto.status,
    });
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    await this.deleteTourUseCase.execute(id);
    return { message: 'Tour deleted successfully' };
  }

  @Put(':id/translations/:lang')
  async upsertTranslation(
    @Param('id') id: string,
    @Param('lang') lang: string,
    @Body() body: {
      name?: string;
      shortDescription?: string;
      fullDescription?: string;
      meetingPoint?: string;
      metaTitle?: string;
      metaDescription?: string;
    },
  ) {
    const tour = await this.tourAdapter.upsertTranslation(id, lang, body);
    return tour.toAdmin();
  }

  @Post(':id/availability')
  async addAvailability(
    @Param('id') id: string,
    @Body() dto: CreateAvailabilityDto,
  ) {
    const tour = await this.tourAdapter.findById(id);
    if (!tour) throw new TourNotFoundException(id);

    const date = new Date(dto.date);
    if (date <= new Date()) {
      throw new AvailabilityDatePastException(dto.date);
    }

    const availability = await this.tourAdapter.addAvailability(id, {
      date,
      availableSeats: dto.availableSeats,
      specialPrice: dto.specialPrice,
      status: dto.status,
    });
    return availability;
  }

  @Put(':id/availability/:availId')
  async updateAvailability(
    @Param('id') id: string,
    @Param('availId') availId: string,
    @Body() dto: UpdateAvailabilityDto,
  ) {
    const availability = await this.tourAdapter.updateAvailability(id, availId, {
      availableSeats: dto.availableSeats,
      specialPrice: dto.specialPrice,
      status: dto.status,
    });
    return availability;
  }

  @Delete(':id/availability/:availId')
  async deleteAvailability(
    @Param('id') id: string,
    @Param('availId') availId: string,
  ) {
    await this.tourAdapter.deleteAvailability(id, availId);
    return { message: 'Availability deleted successfully' };
  }
}
