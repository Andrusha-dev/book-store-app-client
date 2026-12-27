import {ProductsQuery} from "@/features/product/schemas/products-query.schema";
import {AuthorControllerFindManyParams, AuthorsResponseDto, ProductsResponseDto} from "@/shared/api/dto";
import {cacheLife} from "next/cache";
import {productControllerFindMany} from "@/shared/api/services/product";
import {AuthorsQuery} from "@/features/author/schemas/authors-query.schema";
import {authorControllerFindMany} from "@/shared/api/services/author";


export async function getAuthors(params: AuthorControllerFindManyParams): Promise<AuthorsResponseDto> {
    "use cache";
    cacheLife("minutes");

    return await authorControllerFindMany(params);
}