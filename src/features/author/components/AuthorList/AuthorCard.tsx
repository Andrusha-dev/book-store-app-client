import {Heading} from "@/shared/components/ui/Heading";
import Link from "next/link";
import Image from "next/image";
import {AuthorResponseDto} from "@/shared/api/dto";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";


interface AuthorCardProps {
    author: AuthorResponseDto;
}

export function AuthorCard({author}: AuthorCardProps) {
    return (
        <li key={author.id} className="flex flex-col p-2 border border-border rounded-custom bg-card-background">
            <div>
                <Heading headingSize="h3"><Link href={`/authors/${author.id}`} className="text-link-foreground">{author.name}</Link></Heading>
                <Link
                    href={`/products?${productsQueryKeys.authors}=${author.name}`}
                    className="inline-block font-weight-bold hover:text-link-foreground"
                >
                    Книги автора
                </Link>
            </div>
            <div className="relative w-full aspect-square rounded-custom bg-muted-background overflow-hidden">
                <Image
                    src={author.imgUrl}
                    alt="author image"
                    fill
                    loading="eager"
                    sizes="140px"
                    className="object-contain"
                />
            </div>
        </li>
    )
}