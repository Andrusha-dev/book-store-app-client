"use client"

import {Heading} from "@/shared/components/ui/Heading";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";


interface PublisherFiltersProps {
    publishers: string[];
}

export function PublisherFilters({publishers}: PublisherFiltersProps) {
    const {searchParams, toggleParam} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Видавництво</Heading>
            <div className="pl-1 max-h-24 overflow-y-auto scrollbar-track-transparent scrollbar-thumb-border/50 scrollbar-thin">
                {
                    publishers.map((publisher) => (
                        <div key={publisher} className="flex items-center gap-2">
                            <Checkbox
                                checked={searchParams.has(productsQueryKeys.publishers, publisher)}
                                onChange={(e) => toggleParam(productsQueryKeys.publishers, publisher, e.target.checked)}
                            />
                            <span>{publisher}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}