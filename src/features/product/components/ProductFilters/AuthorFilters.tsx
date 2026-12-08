"use client"

import {Heading} from "@/shared/components/ui/Heading";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";


interface AuthorFiltersProps {
    authors: string[];
}

export function AuthorFilters({authors}: AuthorFiltersProps) {
    const {searchParams, toggleParam} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Автор</Heading>
            <div className="pl-1 max-h-24 overflow-y-auto scrollbar-track-transparent scrollbar-thumb-border/50 scrollbar-thin">
                {
                    authors.map((author) => (
                        <div key={author} className="flex items-center gap-2">
                            <Checkbox
                                checked={searchParams.has(productsQueryKeys.authors, author)}
                                onChange={(e) => toggleParam(productsQueryKeys.authors, author, e.target.checked)}
                            />
                            <span>{author}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}