import mongoose from 'mongoose';
import { TransactionRepository } from '../domain/repositories/transaction-repository.js';
import { TransactionModel } from '../models/Transaction.js';

export class MongoTransactionRepository extends TransactionRepository {
  async create(transactionData) {
    return TransactionModel.create(transactionData);
  }

  async updateById(transactionId, userId, updates) {
    return TransactionModel.findOneAndUpdate(
      { _id: transactionId, userId },
      updates,
      { new: true, runValidators: true }
    ).lean();
  }

  async deleteById(transactionId, userId) {
    return TransactionModel.findOneAndDelete({ _id: transactionId, userId }).lean();
  }

  async findById(transactionId, userId) {
    return TransactionModel.findOne({ _id: transactionId, userId }).lean();
  }

  async findRecentByUserId(userId, limit = 8) {
    return TransactionModel.find({ userId })
      .sort({ transactionDate: -1, createdAt: -1 })
      .limit(limit)
      .lean();
  }

  async findByUserIdInRange(userId, startDate, endDate) {
    return TransactionModel.find({
      userId,
      transactionDate: {
        $gte: startDate,
        $lt: endDate
      }
    })
      .sort({ transactionDate: -1, createdAt: -1 })
      .lean();
  }

  async aggregateByMonth(userId, monthCount = 6) {
    return TransactionModel.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(userId)
        }
      },
      {
        $group: {
          _id: {
            month: {
              $dateToString: {
                format: '%Y-%m',
                date: '$transactionDate'
              }
            },
            type: '$type'
          },
          totalAmount: { $sum: '$amount' }
        }
      },
      {
        $sort: {
          '_id.month': -1
        }
      },
      {
        $limit: monthCount * 2
      }
    ]);
  }
}
