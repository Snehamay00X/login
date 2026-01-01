import * as z from "zod/v4";

export const UsernameSchema = z.string().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/);