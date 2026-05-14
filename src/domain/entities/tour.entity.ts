export interface TourTranslationData {
  id?: string;
  language: string;
  name: string;
  shortDescription?: string | null;
  fullDescription?: string | null;
  meetingPoint?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
}

export interface TourAvailabilityData {
  id?: string;
  date: Date;
  availableSeats: number;
  bookedSeats: number;
  specialPrice?: number | null;
  status: string;
}

export interface TourPublicData {
  id: string;
  slug: string;
  category: string | null;
  durationDays: number | null;
  durationHours: number | null;
  difficulty: number | null;
  minGroupSize: number;
  maxGroupSize: number;
  pricePerPerson: number;
  discount3to5Pax: number;
  discount6Plus: number;
  bestSeasons: string[];
  thumbnailUrl: string | null;
  status: string;
  avgRating: number;
  translation: TourTranslationData | null;
}

export interface TourAdminData {
  id: string;
  slug: string;
  category: string | null;
  durationDays: number | null;
  durationHours: number | null;
  difficulty: number | null;
  minGroupSize: number;
  maxGroupSize: number;
  pricePerPerson: number;
  discount3to5Pax: number;
  discount6Plus: number;
  bestSeasons: string[];
  thumbnailUrl: string | null;
  status: string;
  avgRating: number;
  totalBookings: number;
  totalRevenue: number;
  updatedAt: Date;
  translations: TourTranslationData[];
}

export class Tour {
  constructor(
    public readonly id: string,
    public readonly slug: string,
    public readonly category: string | null,
    public readonly durationDays: number | null,
    public readonly durationHours: number | null,
    public readonly difficulty: number | null,
    public readonly minGroupSize: number,
    public readonly maxGroupSize: number,
    public readonly pricePerPerson: number,
    public readonly discount3to5Pax: number,
    public readonly discount6Plus: number,
    public readonly bestSeasons: string[],
    public readonly thumbnailUrl: string | null,
    public readonly status: string,
    public readonly totalBookings: number,
    public readonly totalRevenue: number,
    public readonly avgRating: number,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
    public readonly translations: TourTranslationData[],
    public readonly availability: TourAvailabilityData[],
  ) {}

  isPublished(): boolean {
    return this.status === 'published' || this.status === 'featured';
  }

  calculatePrice(travelers: number): number {
    if (travelers >= 6) {
      return this.pricePerPerson * (1 - this.discount6Plus / 100);
    }
    if (travelers >= 3) {
      return this.pricePerPerson * (1 - this.discount3to5Pax / 100);
    }
    return this.pricePerPerson;
  }

  hasCapacity(travelers: number): boolean {
    return travelers >= this.minGroupSize && travelers <= this.maxGroupSize;
  }

  getTranslation(locale: string = 'es'): TourTranslationData | null {
    const translation = this.translations.find((t) => t.language === locale);
    if (translation) return translation;
    return this.translations.find((t) => t.language === 'es') ?? null;
  }

  toPublic(locale: string = 'es'): TourPublicData {
    return {
      id: this.id,
      slug: this.slug,
      category: this.category,
      durationDays: this.durationDays,
      durationHours: this.durationHours,
      difficulty: this.difficulty,
      minGroupSize: this.minGroupSize,
      maxGroupSize: this.maxGroupSize,
      pricePerPerson: this.pricePerPerson,
      discount3to5Pax: this.discount3to5Pax,
      discount6Plus: this.discount6Plus,
      bestSeasons: this.bestSeasons,
      thumbnailUrl: this.thumbnailUrl,
      status: this.status,
      avgRating: this.avgRating,
      translation: this.getTranslation(locale),
    };
  }

  toAdmin(): TourAdminData {
    return {
      id: this.id,
      slug: this.slug,
      category: this.category,
      durationDays: this.durationDays,
      durationHours: this.durationHours,
      difficulty: this.difficulty,
      minGroupSize: this.minGroupSize,
      maxGroupSize: this.maxGroupSize,
      pricePerPerson: this.pricePerPerson,
      discount3to5Pax: this.discount3to5Pax,
      discount6Plus: this.discount6Plus,
      bestSeasons: this.bestSeasons,
      thumbnailUrl: this.thumbnailUrl,
      status: this.status,
      avgRating: this.avgRating,
      totalBookings: this.totalBookings,
      totalRevenue: this.totalRevenue,
      updatedAt: this.updatedAt,
      translations: this.translations,
    };
  }
}
