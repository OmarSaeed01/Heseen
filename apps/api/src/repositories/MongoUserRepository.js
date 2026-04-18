import { UserRepository } from '../domain/repositories/user-repository.js';
import { UserModel } from '../models/User.js';

export class MongoUserRepository extends UserRepository {
  async create(userData) {
    return UserModel.create(userData);
  }

  async findByEmail(email) {
    return UserModel.findOne({ email }).lean();
  }

  async findById(userId) {
    return UserModel.findById(userId).lean();
  }
}
