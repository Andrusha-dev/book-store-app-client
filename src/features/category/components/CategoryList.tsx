import {CategoryResponseDto, ProductResponseDto, ProductsResponseDto} from "@/shared/api/dto";
import {ProductCard} from "@/features/product/components/ProductList/ProductCard";
import {NotFoundMessage} from "@/shared/components/ui/NotFoundMessage";
import Link from "next/link";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {Heading} from "@/shared/components/ui/Heading";


interface CategoryListProps {
    categories: CategoryResponseDto[];
}

export function CategoryList({categories}: CategoryListProps) {
    return (
        <nav className="rounded-custom bg-card-background text-card-foreground p-2 shadow-md shadow-shadow">
            <Heading headingSize="h2" alignCenter={true}>Категорії книг</Heading>
            {categories.length > 0 ?
                <ul className="p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    {categories.map((category) => (
                        <li key={category.id}>
                            <Link
                                href={`/products?${productsQueryKeys.categories}=${category.name}`}
                                className="block h-full w-full p-2 border border-border rounded-custom cursor-pointer hover:bg-card-hover-background text-lg text-center"
                            >
                                {category.name}
                            </Link>
                        </li>
                    ))}

                </ul>
                : <NotFoundMessage/>}
        </nav>
    )
}