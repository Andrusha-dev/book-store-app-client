import {ProductResponseDto} from "@/shared/api/dto";
import Link from "next/link";

interface ProductCardProps {
    product: ProductResponseDto;
}

export function ProductCard({product}: ProductCardProps) {
    return (
        <li key={product.id} className="border-border rounded-custom bg-card-background hover:bg-card-hover-background">
            <Link href={`/products/${product.id}`} className="block p-4">
                <h3>{product.name}</h3>
                <p>
                    <span><b>Автор:</b> {product.author.name}</span><br/>
                    <span><b>Видавництво:</b> {product.publisher.name}</span><br/>
                    <span><b>Ціна:</b> {product.price} грн</span><br/>
                    <span><b>Кількість:</b> {product.quantity}</span><br/>
                    <span><b>Мова:</b> {product.language}</span><br/>
                    <span><b>Тип обкладинки:</b> {product.coverType}</span><br/>
                    <span><b>Кількість сторінок</b> {product.pages}</span><br/>
                </p>
            </Link>
        </li>
    )
}