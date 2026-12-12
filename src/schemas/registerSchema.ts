import { z } from "zod";

export const registerSchema = z.object({
  fullName: z.string()
    .trim()
    .min(2, "Enter your full name")
    .max(100, "Name is too long"),

  email: z.string()
    .trim()
    .email("Enter a valid email address"),

  password: z.string()
    .min(8, "Password must contain at least 8 characters"),

  confirmPassword: z.string()
    .min(1, "Please confirm your password"),

}).refine(
  (data) => data.password === data.confirmPassword,
  {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  }
);

export type RegisterFormData =
  z.infer<typeof registerSchema>;