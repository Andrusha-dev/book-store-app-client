import {ProductsResponseDto} from "@/shared/api/dto";
import {ProductCard} from "@/features/product/components/ProductCard";

interface ProductListProps {
    productsResponseDto: ProductsResponseDto
}

export function ProductList({productsResponseDto}: ProductListProps) {
    const {data: products, meta} = productsResponseDto;

    return (
        <div className="rounded-custom bg-card-background text-card-foreground p-4">
            <nav>
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {products.map((product) => ProductCard({product}))}
                </ul>
            </nav>
            <nav>

            </nav>
        </div>
    )
}