import {cacheLife} from "next/cache";
import {
    productControllerFindFilterOptions,
    productControllerFindMany,
    productControllerFindOne
} from "@/shared/api/services/product";
import {ProductFiltersResponseDto, ProductResponseDto, ProductsResponseDto} from "@/shared/api/dto";
import {ProductsQuery} from "@/features/product/schemas/products-query.schema";


export async function getProductById(id: string): Promise<ProductResponseDto> {
    "use cache"; //в функції-обгортці для кешування, обовязково вказуємо директиву use cache
    cacheLife("minutes");

    return await productControllerFindOne(id);
}

export async function getManyProducts(productsQuery: ProductsQuery): Promise<ProductsResponseDto> {
    "use cache";
    cacheLife("minutes");

    return await productControllerFindMany(productsQuery);
}

export async function getProductFilterOptions(): Promise<ProductFiltersResponseDto> {
    "use cache";
    cacheLife("minutes");

    return await productControllerFindFilterOptions();
}