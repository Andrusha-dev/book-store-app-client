import {productControllerFindMany} from "@/shared/api/services/product";
import {ProductList} from "@/features/product/components/ProductList";
import {ProductsResponseDto} from "@/shared/api/dto";


export default async function ProductsPage() {
    const productsResponseDto: ProductsResponseDto = await productControllerFindMany({});

    return (
        <section className="sm:w-xl md:w-2xl lg:w-4xl xl:w-6xl p-4 bg-muted-background text-muted-foreground rounded-custom">
            <ProductList productsResponseDto={productsResponseDto}/>
        </section>
    );
}