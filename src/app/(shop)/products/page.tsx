import {productControllerFindMany} from "@/shared/api/services/product";
import {ProductList} from "@/features/product/components/ProductList";
import {ProductsResponseDto} from "@/shared/api/dto";


export default async function ProductsPage() {
    const productsResponseDto: ProductsResponseDto = await productControllerFindMany({});

    return <ProductList productsResponseDto={productsResponseDto}/>;
}