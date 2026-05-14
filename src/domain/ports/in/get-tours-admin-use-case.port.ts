import { TourAdminData } from '../../entities/tour.entity.js';

export interface GetToursAdminResult {
  tours: TourAdminData[];
  total: number;
}

export abstract class GetToursAdminUseCasePort {
  abstract execute(): Promise<GetToursAdminResult>;
}
