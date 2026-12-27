import {z} from "zod";

export const loginInputSchema = z.object({
    email: z.email("поле 'email' має відповідати формату email"),
    password: z.string().min(8, "поле 'пароль' має містити не менше 8 символів")
});

export type LoginInput = z.infer<typeof loginInputSchema>;