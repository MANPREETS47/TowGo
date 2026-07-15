import {z} from "zod";

export const userValidator = z.object({
    name: z.string().trim().min(1, {message: "Name is required"}).max(100),
    email: z.string().trim().email({message: "Invalid email address"}).optional(),
})

export type completeProfileInput = z.infer<typeof userValidator>;