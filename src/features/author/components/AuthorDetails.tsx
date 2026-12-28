import {ProductImageList} from "@/features/product/components/ProductDetails/ProductImageList";
import {Heading} from "@/shared/components/ui/Heading";
import {AuthorResponseDto} from "@/shared/api/dto";
import Link from "next/link";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import Image from "next/image";


interface AuthorDetailsProps {
    author: AuthorResponseDto;
}

export function AuthorDetails({author}: AuthorDetailsProps) {
    return (
        <section className="flex gap-2 rounded-custom bg-card-background p-2 shadow-md shadow-shadow">
            <div className="relative w-80 h-80 aspect-square rounded-custom bg-muted-background overflow-hidden">
                <Image
                    src={author.imgUrl}
                    alt="author image"
                    fill
                    loading="eager"
                    sizes="140px"
                    className="object-contain"
                />
            </div>
            <div className="flex-1">
                <Heading headingSize="h2" alignCenter={true}>{author.name}</Heading>
                <span>
                    <b>Книги автора: </b>
                    <Link
                        href={`/products?${productsQueryKeys.authors}=${author.name}`}
                        className="text-link-foreground"
                    >
                        Книги автора
                    </Link>
                </span><br/>
                <span><b>Дата появи в магазині:</b> {new Date(author.createdAt).toLocaleDateString()}</span><br/>
                <Heading headingSize="h3" alignCenter={true}>Інформація про автора</Heading>
                <p className="text-justify">{author.description}</p>
            </div>
        </section>
    );
}