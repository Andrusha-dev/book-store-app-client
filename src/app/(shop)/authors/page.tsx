import {ProductsQuery, productsQuerySchema} from "@/features/product/schemas/products-query.schema";
import {getManyProducts, getProductFilterOptions} from "@/features/product/api/product.clients";
import {ProductFilters} from "@/features/product/components/ProductFilters/ProductFilters";
import {ProductSort} from "@/features/product/components/ProductSort";
import {ProductList} from "@/features/product/components/ProductList/ProductList";
import {Pagination} from "@/shared/components/ui/Pagination";
import {AuthorsQuery, authorsQuerySchema} from "@/features/author/schemas/authors-query.schema";
import {getAuthors} from "@/features/author/api/author.clients";
import {AuthorsResponseDto} from "@/shared/api/dto";
import {AuthorList} from "@/features/author/components/AuthorList/AuthorList";
import {AuthorSearchFilter} from "@/features/author/components/AuthorSearchFilter";
import {AuthorSort} from "@/features/author/components/AuthorSort";


export default async function AuthorsPage({searchParams}: PageProps<"/authors">) {
    const raw = await searchParams;
    const authorsQuery: AuthorsQuery = authorsQuerySchema.parse(raw);

    const authorsResponseDto: AuthorsResponseDto = await getAuthors(authorsQuery)

    return (
        <section className="p-2 bg-muted-background text-muted-foreground rounded-custom flex flex-col gap-2">
            <div className="flex items-stretch gap-2">
                <AuthorSearchFilter/>
                <AuthorSort/>
            </div>
            <AuthorList authors={authorsResponseDto.data}/>
            <Pagination meta={authorsResponseDto.meta}/>
        </section>
    );
}