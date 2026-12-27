import {Pagination} from "@/shared/components/ui/Pagination";
import {PublishersResponseDto} from "@/shared/api/dto";
import {PublishersQuery, publishersQuerySchema} from "@/features/publisher/schemas/publishers-query.schema";
import {getPublishers} from "@/features/publisher/api/publisher.clients";
import {PublisherList} from "@/features/publisher/components/PublisherList";
import {PublisherSort} from "@/features/publisher/components/PublisherSort";
import {PublisherSearchFilter} from "@/features/publisher/components/PublisherSearchFilter";


export default async function PublishersPage({searchParams}: PageProps<"/publishers">) {
    const raw = await searchParams;
    const publishersQuery: PublishersQuery = publishersQuerySchema.parse(raw);

    const publishersResponseDto: PublishersResponseDto = await getPublishers(publishersQuery);

    return (
        <section className="p-2 bg-muted-background text-muted-foreground rounded-custom flex flex-col gap-2">
            <div className="flex items-stretch gap-2">
                <PublisherSearchFilter/>
                <PublisherSort/>
            </div>
            <PublisherList publishers={publishersResponseDto.data}/>
            <Pagination meta={publishersResponseDto.meta}/>
        </section>
    );
}