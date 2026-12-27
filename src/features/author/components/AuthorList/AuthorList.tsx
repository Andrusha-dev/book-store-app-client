import {NotFoundMessage} from "@/shared/components/ui/NotFoundMessage";
import {AuthorResponseDto} from "@/shared/api/dto";
import {AuthorCard} from "@/features/author/components/AuthorList/AuthorCard";


interface AuthorListProps {
    authors: AuthorResponseDto[];
}

export function AuthorList({authors}: AuthorListProps) {
    if (authors.length === 0) {
        return <NotFoundMessage/>;
    }
    return (
        <nav className="rounded-custom bg-card-background text-card-foreground p-2 shadow-md shadow-shadow">
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                {authors.map((author) => AuthorCard({author}))}
            </ul>
        </nav>
    )
}