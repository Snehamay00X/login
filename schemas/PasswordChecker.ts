import * as z from "zod/v4";

export const PasswordSchema = z.string().min(8).max(32);