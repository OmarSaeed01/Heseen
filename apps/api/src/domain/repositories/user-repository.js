export class UserRepository {
  async create() {
    throw new Error('UserRepository.create must be implemented');
  }

  async findByEmail() {
    throw new Error('UserRepository.findByEmail must be implemented');
  }

  async findById() {
    throw new Error('UserRepository.findById must be implemented');
  }
}
