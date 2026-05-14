import { IsString, IsOptional, IsNumber, IsArray, IsUrl, Min, Max, MinLength, IsIn, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class CreateTranslationDto {
  @IsString()
  @IsIn(['es', 'en'])
  language: string;

  @IsString()
  @MinLength(2)
  name: string;

  @IsOptional()
  @IsString()
  shortDescription?: string;

  @IsOptional()
  @IsString()
  fullDescription?: string;

  @IsOptional()
  @IsString()
  meetingPoint?: string;

  @IsOptional()
  @IsString()
  metaTitle?: string;

  @IsOptional()
  @IsString()
  metaDescription?: string;
}

export class CreateTourDto {
  @IsString()
  @MinLength(3)
  slug: string;

  @IsOptional()
  @IsString()
  @IsIn(['cultural', 'adventure', 'nature', 'mixed'])
  category?: string;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  durationDays?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  durationHours?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Max(5)
  @Type(() => Number)
  difficulty?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  minGroupSize?: number;

  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  maxGroupSize?: number;

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  pricePerPerson: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  discount3to5Pax?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(100)
  @Type(() => Number)
  discount6Plus?: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  bestSeasons?: string[];

  @IsOptional()
  @IsString()
  thumbnailUrl?: string;

  @IsOptional()
  @IsString()
  @IsIn(['draft', 'published', 'featured', 'hidden'])
  status?: string;

  @ValidateNested()
  @Type(() => CreateTranslationDto)
  translation: CreateTranslationDto;
}
