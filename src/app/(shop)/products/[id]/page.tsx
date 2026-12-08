import {productControllerFindOne} from "@/shared/api/services/product";
import {ProductResponseDto} from "@/shared/api/dto";
import {ProductDetails} from "@/features/product/components/ProductDetails/ProductDetails";
import {getProductById} from "@/features/product/api/product.clients";

export const instant = false;

export default async function ProductPage({params}: PageProps<"/products/[id]">) {
    const {id} = await params;
    const productResponseDto: ProductResponseDto = await getProductById(id);

    return (
        <section className="p-2 bg-muted-background text-muted-foreground rounded-custom">
            <ProductDetails product={productResponseDto}/>
        </section>
    );
}