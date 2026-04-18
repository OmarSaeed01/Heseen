import { asyncHandler } from '../utils/errors.js';

export class AuthController {
  constructor({ authService }) {
    this.register = asyncHandler(async (request, response) => {
      const result = await authService.register(request.body);
      response.status(201).json(result);
    });

    this.login = asyncHandler(async (request, response) => {
      const result = await authService.login(request.body);
      response.status(200).json(result);
    });

    this.profile = asyncHandler(async (request, response) => {
      const result = await authService.getProfile(request.user.sub);
      response.status(200).json(result);
    });
  }
}
