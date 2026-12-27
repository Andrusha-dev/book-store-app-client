"use client"

import {useRouter, useSearchParams} from "next/navigation";
import {SortOrder} from "@/shared/components/ui/SortOrder";
import {
    productSortByKeys,
    productsQueryKeys
} from "@/features/product/schemas/products-query.schema";
import {productSortByLabels} from "@/features/product/constants/product-sort-by.constants";



export function ProductSort() {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    const router = useRouter();

    const handleChange = (value: string) => {
        params.set(productsQueryKeys.sortBy, value);
        params.set(productsQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    };

    return (
        <section className="flex gap-2 self-start rounded-custom bg-card-background p-2 shadow-md shadow-shadow">
            <SortOrder/>
            <div>
                <label>Тип сортування: </label>
                <select
                    value={searchParams.get(productsQueryKeys.sortBy) ?? productSortByKeys.createdAt}
                    onChange={(e) => handleChange(e.target.value)}
                    className="p-1 outline-none border border-border hover:bg-input-focus-background rounded-custom bg-input-background text-input-foreground"
                >
                    {
                        //В productSortByLabels і productSortByKeys однакові ключі, тому для відображення списку option можна використовувати productSortByLabels як для ключів так і для вмісту
                        Object.entries(productSortByLabels).map(([key, value]) => (
                            <option key={key} value={key}>{value}</option>
                        ))
                    }
                </select>
            </div>
        </section>

    )
}

