import {productControllerFindFilterOptions, productControllerFindMany} from "@/shared/api/services/product";
import {ProductList} from "@/features/product/components/ProductList/ProductList";
import {ProductControllerFindManyParams, ProductsResponseDto} from "@/shared/api/dto";
import {Pagination} from "@/shared/components/ui/Pagination";
import {ProductsQuery, productsQuerySchema} from "@/features/product/schemas/products-query.schema";
import {ProductFilters} from "@/features/product/components/ProductFilters/ProductFilters";
import {getManyProducts, getProductFilterOptions} from "@/features/product/api/product.clients";
import {SortOrder} from "@/shared/components/ui/SortOrder";
import {ProductSort} from "@/features/product/components/ProductSort";



export default async function ProductsPage({searchParams}: PageProps<"/products">) {
    const raw = await searchParams;
    const productsQuery: ProductsQuery = productsQuerySchema.parse(raw);

    const [productsResponseDto, productFiltersResponseDto] = await Promise.all([
        getManyProducts(productsQuery),//Тип ProductsQuery має бути повністю сумісним з типом аргументу методу
        getProductFilterOptions()
    ]);

    return (
        <section className="p-2 bg-muted-background text-muted-foreground rounded-custom flex items-start gap-2">
            <ProductFilters filters={productFiltersResponseDto}/>
            <div className="min-w-0 flex flex-col flex-1 gap-2">
                <ProductSort/>
                <ProductList products={productsResponseDto.data}/>
                <Pagination meta={productsResponseDto.meta}/>
            </div>
        </section>
    );
}