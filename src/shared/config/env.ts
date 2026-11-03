import {z} from "zod";


const envSchema = z.object({
    NODE_ENV: z.enum(['development', 'testing', 'production']).default('development'),
    NEXT_PUBLIC_BACKEND_URL: z.url().default('http://localhost:3000'),
});

export const env = envSchema.parse(process.env);