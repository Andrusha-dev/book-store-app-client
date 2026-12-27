import {ProductsQuery} from "@/features/product/schemas/products-query.schema";

//Обєкт з україномовними мітками для фільтрів товарів
export const productFiltersLabels: Record<keyof Omit<ProductsQuery, "pageNo" | "pageSize" | "sortBy" | "sortOrder">, string> = {
    categories: "категорії",
    authors: "автори",
    publishers: "видавництва",
    minPrice: "мін. ціна",
    maxPrice: "макс. ціна",
    coverTypes: "тип обкладинки",
    languages: "мова",
    search: "пошук",
}