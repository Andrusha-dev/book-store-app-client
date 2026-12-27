import {ProductSortBy, productSortByKeys} from "@/features/product/schemas/products-query.schema";


export const productSortByLabels: Record<ProductSortBy, string> = {
    createdAt: "дата створення",
    price: "ціна",
    name: "назва"
}