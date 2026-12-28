import {getAuthorById} from "@/features/author/api/author.clients";
import {AuthorResponseDto} from "@/shared/api/dto";
import {AuthorDetails} from "@/features/author/components/AuthorDetails";


export const instant = false;

export default async function AuthorPage({params}: PageProps<"/authors/[id]">) {
    const {id} = await params;
    const authorResponseDto: AuthorResponseDto = await getAuthorById(id);

    return(
        <section className="p-2 bg-muted-background text-muted-foreground rounded-custom">
            <AuthorDetails author={authorResponseDto}/>
        </section>
    )
}