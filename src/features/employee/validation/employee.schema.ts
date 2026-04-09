import { z } from "zod";

export const employeeSchema = z.object({
  name: z.string()
    .min(3, "Name must be at least 3 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z.string()
    .email("Invalid email address"),
  age: z.number()
    .min(18, "Age must be at least 18")
    .max(65, "Age must be at most 65"),
});

export type EmployeeFormData = z.infer<typeof employeeSchema>;
