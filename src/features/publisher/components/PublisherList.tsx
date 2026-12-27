import {Heading} from "@/shared/components/ui/Heading";
import Link from "next/link";
import {NotFoundMessage} from "@/shared/components/ui/NotFoundMessage";
import {PublisherResponseDto} from "@/shared/api/dto";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";


interface PublisherListProps {
    publishers: PublisherResponseDto[];
}

export function PublisherList({publishers}: PublisherListProps) {
    return (
        <nav className="rounded-custom bg-card-background text-card-foreground p-2 shadow-md shadow-shadow">
            <Heading headingSize="h2" alignCenter={true}>Видавництва</Heading>
            {publishers.length > 0 ?
                <ul className="p-2 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    {publishers.map((publisher) => (
                        <li key={publisher.id}>
                            <Link
                                href={`/products?${productsQueryKeys.publishers}=${publisher.name}`}
                                className="block h-full w-full p-2 border border-border rounded-custom cursor-pointer hover:bg-card-hover-background text-lg text-center"
                            >
                                {publisher.name}
                            </Link>
                        </li>
                    ))}

                </ul>
                : <NotFoundMessage/>}
        </nav>
    )
}