import {ProductResponseDto} from "@/shared/api/dto";
import Link from "next/link";
import {Heading} from "@/shared/components/ui/Heading";

interface ProductCardProps {
    product: ProductResponseDto;
}

export function ProductCard({product}: ProductCardProps) {
    return (
        <li key={product.id} className="border-border rounded-custom bg-card-background">
            <Heading headingSize="h3"><Link href={`/products/${product.id}`} className="text-link-foreground">{product.name}</Link></Heading>
            <span><b>Автор:</b> {product.author.name}</span><br/>
            <span><b>Видавництво:</b> {product.publisher.name}</span><br/>
            <span>
                <b>Категорії:</b>
                {product.categories.map((category) => ` ${category.name} `)}
            </span><br/>
            <span><b>Ціна:</b> {product.price} грн</span><br/>
            <span><b>Кількість:</b> {product.quantity}</span><br/>
            <span><b>Мова:</b> {product.language}</span><br/>
            <span><b>Тип обкладинки:</b> {product.coverType}</span><br/>
            <span><b>Кількість сторінок:</b> {product.pages}</span><br/>
            <span><b>Дата появи в магазині:</b> {new Date(product.createdAt).toLocaleDateString()}</span>

        </li>
    )
}