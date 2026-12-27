import {z} from "zod";
import {arrayPreprocess} from "@/shared/utils/validation.utils";


export const productSortBySchema = z.enum(['createdAt', 'price', 'name']);
export type ProductSortBy = z.infer<typeof productSortBySchema>;
export const productCoverTypesSchema = z.enum(['HARD', 'SOFT']);
export type ProductCoverTypes = z.infer<typeof productCoverTypesSchema>;
export const productSortOrderSchema = z.enum(['asc', 'desc']);

//Схема яка приводить параметри url в контракт сумісний з dto
export const productsQuerySchema = z.object({
    sortBy: productSortBySchema.default("createdAt"),
    categories: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    authors: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    publishers: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    minPrice: z.coerce.number().min(0).optional(),
    maxPrice: z.coerce.number().min(0).optional(),
    coverTypes: z.preprocess(arrayPreprocess, z.array(productCoverTypesSchema)).optional(),
    languages: z.preprocess(arrayPreprocess, z.array(z.string())).optional(),
    search: z.string().nonempty().optional(),
    pageNo: z.coerce.number().min(0).default(0),
    pageSize: z.coerce.number().min(1).max(100).default(10),
    sortOrder: productSortOrderSchema.default("asc")
});

export type ProductsQuery = z.infer<typeof productsQuerySchema>;
//Обєкт, що містить поля схеми, в якості ключів та значень
export const productsQueryKeys = productsQuerySchema.keyof().enum;

//Обєкт, що містить поля і значення на основі типу поля sortBy
export const productSortByKeys = productSortBySchema.enum;

//Обєкт, що містить поля і значення на основі типу поля productCoverTypes
export const productCoverTypesKeys = productCoverTypesSchema.enum;

