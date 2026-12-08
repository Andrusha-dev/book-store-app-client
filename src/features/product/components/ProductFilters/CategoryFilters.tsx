"use client"

import {Heading} from "@/shared/components/ui/Heading";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";


interface CategoryFiltersProps {
    categories: string[];
}

export function CategoryFilters({categories}: CategoryFiltersProps) {
    const {searchParams, toggleParam} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Категорія</Heading>
            <div className="pl-1 max-h-24 overflow-y-auto scrollbar-gutter-stable scrollbar-track-transparent scrollbar-thumb-border/50 scrollbar-thin">
                {
                    categories.map((category) => (
                        <div key={category} className="flex items-center gap-2">
                            <Checkbox
                                checked={searchParams.has(productsQueryKeys.categories, category)}
                                onChange={(e) => toggleParam(productsQueryKeys.categories, category, e.target.checked)}
                            />
                            <span>{category}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}