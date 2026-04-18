export class TransactionRepository {
  async create() {
    throw new Error('TransactionRepository.create must be implemented');
  }

  async updateById() {
    throw new Error('TransactionRepository.updateById must be implemented');
  }

  async deleteById() {
    throw new Error('TransactionRepository.deleteById must be implemented');
  }

  async findById() {
    throw new Error('TransactionRepository.findById must be implemented');
  }

  async findRecentByUserId() {
    throw new Error('TransactionRepository.findRecentByUserId must be implemented');
  }

  async findByUserIdInRange() {
    throw new Error('TransactionRepository.findByUserIdInRange must be implemented');
  }

  async aggregateByMonth() {
    throw new Error('TransactionRepository.aggregateByMonth must be implemented');
  }
}
