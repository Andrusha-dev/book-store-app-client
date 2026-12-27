"use client"

import {useRouter, useSearchParams} from "next/navigation";
import {SortOrder} from "@/shared/components/ui/SortOrder";
import {publisherSortByKeys, publishersQueryKeys} from "@/features/publisher/schemas/publishers-query.schema";
import {publisherSortByLabels} from "@/features/publisher/constants/publisher-sort-by.constants";


export function PublisherSort() {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    const router = useRouter();

    const handleChange = (value: string) => {
        params.set(publishersQueryKeys.sortBy, value);
        params.set(publishersQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    };

    return (
        <section className="flex gap-2 self-start rounded-custom bg-card-background p-2 shadow-md shadow-shadow">
            <SortOrder/>
            <div>
                <label>Тип сортування: </label>
                <select
                    value={searchParams.get(publishersQueryKeys.sortBy) ?? publisherSortByKeys.createdAt}
                    onChange={(e) => handleChange(e.target.value)}
                    className="p-1 outline-none border border-border hover:bg-input-focus-background rounded-custom bg-input-background text-input-foreground"
                >
                    {
                        //В authorSortByLabels і authorSortByKeys однакові ключі, тому для відображення списку option можна використовувати authorSortByLabels як для ключів так і для вмісту
                        Object.entries(publisherSortByLabels).map(([key, value]) => (
                            <option key={key} value={key}>{value}</option>
                        ))
                    }
                </select>
            </div>
        </section>

    )
}