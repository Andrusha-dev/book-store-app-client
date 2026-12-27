import {
    PublisherSortBy,
    publisherSortByKeys,
    PublishersQuery
} from "@/features/publisher/schemas/publishers-query.schema";


export const publisherSortByLabels: Record<PublisherSortBy, string> = {
    createdAt: "дата створення",
    name: "назва"
}