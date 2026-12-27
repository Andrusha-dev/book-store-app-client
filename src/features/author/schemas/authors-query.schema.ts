import {z} from "zod";
import {productSortOrderSchema} from "@/features/product/schemas/products-query.schema";

export const authorSortBySchema = z.enum(['createdAt', 'name']);
export type AuthorSortBy = z.infer<typeof authorSortBySchema>;
export const authorSortOrderSchema = z.enum(['asc', 'desc']);

export const authorsQuerySchema = z.object({
    sortBy: authorSortBySchema.default("createdAt"),
    search: z.string().nonempty().optional(),
    pageNo: z.coerce.number().min(0).default(0),
    pageSize: z.coerce.number().min(1).max(100).default(10),
    sortOrder: authorSortOrderSchema.default("asc")
});

export type AuthorsQuery = z.infer<typeof authorsQuerySchema>;

export const authorsQueryKeys = authorsQuerySchema.keyof().enum;

export const authorSortByKeys = authorSortBySchema.enum;