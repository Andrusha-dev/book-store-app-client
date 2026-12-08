"use client"

import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";
import {Heading} from "@/shared/components/ui/Heading";
import {PRODUCT_FILTERS_KEYS, productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {Button} from "@/shared/components/ui/Button";
import {X} from "lucide-react";


export function SelectedFilters() {
    const {searchParams, resetParams, resetParam} = useProductUrlParams();
    const activeFiltersKeys: string[] = PRODUCT_FILTERS_KEYS.filter(key => (searchParams.has(key)));

    if(activeFiltersKeys.length === 0) {
        return null;
    }

    return (
        <section className="flex flex-col justify-between gap-2 border-b border-border pb-2">
            <Heading headingSize="h3">Обрані фільтри</Heading>
            <div className="pl-1 max-h-24 overflow-y-auto scrollbar-track-transparent scrollbar-thumb-border/50 scrollbar-thin">
                {activeFiltersKeys.map((key) => (
                    <button
                        key={key}
                        onClick={() => resetParam(key)}
                        className="inline-block text-xs border border-border bg-muted-background text-muted-foreground rounded-custom px-1 mr-1 cursor-pointer"
                    >
                        {key}
                        <X className="inline-block ml-1 w-3 h-3"/>
                    </button>
                ))}
            </div>
            <Button
                text="Скинути фільтри"
                onClick={resetParams}
                padding="min"
            />
        </section>
    )
}