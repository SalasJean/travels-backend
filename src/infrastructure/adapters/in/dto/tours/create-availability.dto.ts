import { IsString, IsNumber, IsOptional, Min, IsIn } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAvailabilityDto {
  @IsString()
  date: string;

  @IsNumber()
  @Min(1)
  @Type(() => Number)
  availableSeats: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  specialPrice?: number;

  @IsOptional()
  @IsString()
  @IsIn(['available', 'almost_full', 'full', 'blocked'])
  status?: string;
}

export class UpdateAvailabilityDto {
  @IsOptional()
  @IsNumber()
  @Min(1)
  @Type(() => Number)
  availableSeats?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Type(() => Number)
  specialPrice?: number;

  @IsOptional()
  @IsString()
  @IsIn(['available', 'almost_full', 'full', 'blocked'])
  status?: string;
}
