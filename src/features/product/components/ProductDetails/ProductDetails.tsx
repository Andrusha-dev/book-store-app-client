import {ProductResponseDto} from "@/shared/api/dto";
import {Heading} from "@/shared/components/ui/Heading";
import Link from "next/link";
import Image from "next/image";
import {ProductImageList} from "@/features/product/components/ProductDetails/ProductImageList";
import {AddToCartButton} from "@/features/product/components/ProductDetails/AddToCartButton";

interface ProductDetailsProps {
    product: ProductResponseDto;
}

export function ProductDetails({product}: ProductDetailsProps) {
    return (
        <section className="flex gap-2 border-border rounded-custom bg-card-background p-2 shadow-md shadow-shadow">
            <ProductImageList imgUrls={product.imgUrls}/>
            <div className="flex-1 flex flex-col gap-2">
                <div>
                    <Heading headingSize="h2">{product.name}</Heading>
                    <span><b>Автор:</b> {product.author.name}</span><br/>
                    <span><b>Видавництво:</b> {product.publisher.name}</span><br/>
                    <span><b>Категорії:</b>{product.categories.map((category) => ` ${category.name} `)}</span><br/>
                    <span><b>Ціна:</b> {product.price} грн</span><br/>
                    <span><b>Кількість:</b> {product.quantity}</span><br/>
                    <span><b>Мова:</b> {product.language}</span><br/>
                    <span><b>Тип обкладинки:</b> {product.coverType}</span><br/>
                    <span><b>Кількість сторінок:</b> {product.pages}</span><br/>
                    <span><b>Дата появи в магазині:</b> {new Date(product.createdAt).toLocaleDateString()}</span><br/>
                </div>
                <AddToCartButton productId={product.id}/>
            </div>
        </section>
    );
}