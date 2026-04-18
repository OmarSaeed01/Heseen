import { z } from 'zod';
import { transactionCategories } from '../domain/entities/transaction-categories.js';
import { AppError } from '../utils/errors.js';

const transactionSchema = z.object({
  type: z.enum(['income', 'expense']),
  amount: z.coerce.number().positive(),
  category: z.enum(transactionCategories),
  note: z.string().trim().max(180).optional().default(''),
  transactionDate: z.string().datetime().or(z.string().date())
});

export class TransactionService {
  constructor({ transactionRepository }) {
    this.transactionRepository = transactionRepository;
  }

  async create(userId, payload) {
    const validatedPayload = transactionSchema.parse(payload);
    const transaction = await this.transactionRepository.create({
      userId,
      ...validatedPayload,
      transactionDate: new Date(validatedPayload.transactionDate)
    });

    return this.#mapTransaction(transaction);
  }

  async update(userId, transactionId, payload) {
    const validatedPayload = transactionSchema.parse(payload);
    const transaction = await this.transactionRepository.updateById(transactionId, userId, {
      ...validatedPayload,
      transactionDate: new Date(validatedPayload.transactionDate)
    });

    if (!transaction) {
      throw new AppError('Transaction not found', 404);
    }

    return this.#mapTransaction(transaction);
  }

  async remove(userId, transactionId) {
    const transaction = await this.transactionRepository.deleteById(transactionId, userId);

    if (!transaction) {
      throw new AppError('Transaction not found', 404);
    }
  }

  async listRecent(userId, limit = 10) {
    const transactions = await this.transactionRepository.findRecentByUserId(userId, limit);
    return transactions.map((transaction) => this.#mapTransaction(transaction));
  }

  #mapTransaction(transaction) {
    return {
      id: transaction._id.toString(),
      type: transaction.type,
      amount: transaction.amount,
      category: transaction.category,
      note: transaction.note,
      transactionDate: transaction.transactionDate,
      createdAt: transaction.createdAt
    };
  }
}
