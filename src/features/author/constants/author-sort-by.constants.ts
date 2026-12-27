import {ProductSortBy} from "@/features/product/schemas/products-query.schema";
import {AuthorSortBy} from "@/features/author/schemas/authors-query.schema";


export const authorSortByLabels: Record<AuthorSortBy, string> = {
    createdAt: "дата створення",
    name: "назва"
}