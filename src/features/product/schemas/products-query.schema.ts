import {z} from "zod";
import {arrayPreprocess} from "@/shared/utils/validation.utils";



export const productsQuerySchema = z.object({
    sortBy: z.enum(['createdAt', 'price', 'name']).default("createdAt"),
    categories: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    authors: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    publishers: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),
    coverTypes: z.preprocess(arrayPreprocess, z.array(z.enum(['HARD', 'SOFT']))).optional(),
    languages: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    search: z.string().nonempty().optional(),
    pageNo: z.coerce.number().min(0).default(0),
    pageSize: z.coerce.number().min(1).max(100).default(10),
    sortOrder: z.enum(['asc', 'desc']).default("asc")
});

export type ProductsQuery = z.infer<typeof productsQuerySchema>;
//Обєкт, що містить ключі схеми, в якості ключів та значень
export const productsQueryKeys = productsQuerySchema.keyof().enum;
//Масив, що містить ключі фільтрів (відповідно ключі pageNo, pageSize, sortBy, sortOrder відсутні)
export const PRODUCT_FILTERS_KEYS = productsQuerySchema
    .omit({search: true, pageNo: true, pageSize: true, sortBy: true, sortOrder: true})
    .keyof()
    .options;
