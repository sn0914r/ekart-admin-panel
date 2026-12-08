import { z } from "zod";
import { USER_ROLES } from "./users.constants";

const validRoles = [USER_ROLES.USER, USER_ROLES.ADMIN, USER_ROLES.DEMO_ADMIN];

export const updateUserSchema = z
  .object({
    role: z.enum(validRoles).optional(),
    isActive: z.boolean().optional(),
  })
  .refine((data) => data.role !== undefined || data.isActive !== undefined, {
    message: "At least one field (role or isActive) is required to update",
  });

export const editUserRoleSchema = z.object({
  role: z.enum(validRoles, {
    required_error: "Role is required",
  }),
});
