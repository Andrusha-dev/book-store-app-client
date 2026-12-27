import {cacheLife} from "next/cache";
import {publisherControllerFindMany} from "@/shared/api/services/publisher";
import {PublisherControllerFindManyParams, PublishersResponseDto} from "@/shared/api/dto";


export async function getPublishers(params: PublisherControllerFindManyParams): Promise<PublishersResponseDto> {
    "use cache"
    cacheLife("minutes");

    return await publisherControllerFindMany(params);
}