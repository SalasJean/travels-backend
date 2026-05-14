export abstract class DeleteTourUseCasePort {
  abstract execute(id: string): Promise<void>;
}
