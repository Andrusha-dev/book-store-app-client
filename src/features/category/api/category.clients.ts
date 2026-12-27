import {cacheLife} from "next/cache";
import {
    productControllerFindFilterOptions,
    productControllerFindMany,
    productControllerFindOne
} from "@/shared/api/services/product";
import {
    CategoryResponseDto,
    ProductFiltersResponseDto,
    ProductResponseDto,
    ProductsResponseDto
} from "@/shared/api/dto";
import {ProductsQuery} from "@/features/product/schemas/products-query.schema";
import {categoryControllerFindAll} from "@/shared/api/services/category";


export async function getCategories(): Promise<CategoryResponseDto[]> {
    "use cache";
    cacheLife("minutes");

    return await categoryControllerFindAll();
}