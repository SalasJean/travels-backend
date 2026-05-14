import { Controller, Get, Param, Query } from '@nestjs/common';
import { GetToursUseCase } from '../../../../application/use-cases/tours/get-tours.use-case.js';
import { GetTourBySlugUseCase } from '../../../../application/use-cases/tours/get-tour-by-slug.use-case.js';
import { TourFiltersDto } from '../dto/tours/tour-filters.dto.js';

@Controller('tours')
export class ToursPublicController {
  constructor(
    private readonly getToursUseCase: GetToursUseCase,
    private readonly getTourBySlugUseCase: GetTourBySlugUseCase,
  ) {}

  @Get()
  async getTours(@Query() filters: TourFiltersDto) {
    return this.getToursUseCase.execute({
      category: filters.category,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      duration: filters.duration,
      locale: filters.locale,
    });
  }

  @Get(':slug')
  async getTourBySlug(
    @Param('slug') slug: string,
    @Query('locale') locale?: string,
  ) {
    return this.getTourBySlugUseCase.execute(slug, locale);
  }

  @Get(':slug/availability')
  async getAvailability(@Param('slug') slug: string) {
    return this.getTourBySlugUseCase.execute(slug);
  }
}
