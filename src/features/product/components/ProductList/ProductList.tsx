import {ProductResponseDto, ProductsResponseDto} from "@/shared/api/dto";
import {ProductCard} from "@/features/product/components/ProductList/ProductCard";
import {NotFoundMessage} from "@/shared/components/ui/NotFoundMessage";


interface ProductListProps {
    products: ProductResponseDto[];
}

export function ProductList({products}: ProductListProps) {
    if (products.length === 0) {
        return <NotFoundMessage/>;
    }
    return (
        <nav className="rounded-custom bg-card-background text-card-foreground p-2 shadow-md shadow-shadow">
            <ul className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {products.map((product) => ProductCard({product}))}
            </ul>
        </nav>
    )
}