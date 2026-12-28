import {ProductsQuery} from "@/features/product/schemas/products-query.schema";
import {
    AuthorControllerFindManyParams,
    AuthorResponseDto,
    AuthorsResponseDto,
    ProductsResponseDto
} from "@/shared/api/dto";
import {cacheLife} from "next/cache";
import {productControllerFindMany} from "@/shared/api/services/product";
import {AuthorsQuery} from "@/features/author/schemas/authors-query.schema";
import {authorControllerFindMany, authorControllerFindOne} from "@/shared/api/services/author";


export async function getAuthors(params: AuthorControllerFindManyParams): Promise<AuthorsResponseDto> {
    "use cache";
    cacheLife("minutes");

    return await authorControllerFindMany(params);
}

export async function getAuthorById(id: string): Promise<AuthorResponseDto> {
    "use cache";
    cacheLife("minutes");

    return await authorControllerFindOne(id);
}