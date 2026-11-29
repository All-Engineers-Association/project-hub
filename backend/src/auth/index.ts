export { AuthModule } from './auth.module.js';
export { CurrentUser } from './decorators/current-user.decorator.js';
export { ROLES_KEY, Roles } from './decorators/roles.decorator.js';
export { JwtAuthGuard } from './guards/jwt-auth.guard.js';
export { RolesGuard } from './guards/roles.guard.js';
export type {
  AuthenticatedRequest,
  AuthenticatedUser,
  Role,
} from './types/auth.types.js';
