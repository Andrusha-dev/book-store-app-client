import {z} from "zod";

export const publisherSortBySchema = z.enum(['createdAt', 'name']);
export type PublisherSortBy = z.infer<typeof publisherSortBySchema>;
export const publisherSortOrderSchema = z.enum(['asc', 'desc']);

export const publishersQuerySchema = z.object({
    sortBy: publisherSortBySchema.default("createdAt"),
    search: z.string().nonempty().optional(),
    pageNo: z.coerce.number().min(0).default(0),
    pageSize: z.coerce.number().min(1).max(100).default(10),
    sortOrder: publisherSortOrderSchema.default("asc")
});

export type PublishersQuery = z.infer<typeof publishersQuerySchema>;

export const publishersQueryKeys = publishersQuerySchema.keyof().enum;

export const publisherSortByKeys = publisherSortBySchema.enum;