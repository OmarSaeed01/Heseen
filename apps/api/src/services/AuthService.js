import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { AppError } from '../utils/errors.js';
import { signToken } from '../utils/token.js';

const registerSchema = z.object({
  name: z.string().trim().min(2).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(128)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(128)
});

export class AuthService {
  constructor({ userRepository, jwtSecret }) {
    this.userRepository = userRepository;
    this.jwtSecret = jwtSecret;
  }

  async register(payload) {
    const validatedPayload = registerSchema.parse(payload);
    const existingUser = await this.userRepository.findByEmail(validatedPayload.email);

    if (existingUser) {
      throw new AppError('An account with this email already exists', 409);
    }

    const passwordHash = await bcrypt.hash(validatedPayload.password, 10);
    const user = await this.userRepository.create({
      ...validatedPayload,
      passwordHash
    });

    return this.#buildAuthResponse(user);
  }

  async login(payload) {
    const validatedPayload = loginSchema.parse(payload);
    const user = await this.userRepository.findByEmail(validatedPayload.email);

    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const passwordMatches = await bcrypt.compare(validatedPayload.password, user.passwordHash);

    if (!passwordMatches) {
      throw new AppError('Invalid email or password', 401);
    }

    return this.#buildAuthResponse(user);
  }

  async getProfile(userId) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return {
      id: user._id.toString(),
      name: user.name,
      email: user.email
    };
  }

  #buildAuthResponse(user) {
    return {
      token: signToken(
        {
          sub: user._id.toString(),
          email: user.email,
          name: user.name
        },
        this.jwtSecret
      ),
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email
      }
    };
  }
}
