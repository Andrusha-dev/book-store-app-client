import {z} from "zod";


export const registerInputSchema = z.object({
    "email": z.email(),
    "password": z.string().min(8, "Пароль має містити не менше 8 символів"),
    "username": z.string().min(4, "Поле username має містити не менше 4 символів"),
    "firstname": z.string(),
    "lastname": z.string(),
    "phone": z.string().regex(/^\+380\d{9}$/, "Телефон має відповідати формату +380XXXXXXXXX"),
    "birthYear": z.coerce.number().min(1900, "Мінімальний рік має бути 1900").max(2026, "Максимальний рік має бути 2026"),
    "isMarried": z.boolean()
})

export type RegisterInput = z.infer<typeof registerInputSchema>;

