"use client"

import {Heading} from "@/shared/components/ui/Heading";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {
    ProductCoverTypes,
    productCoverTypesKeys,
    ProductsQuery,
    productsQueryKeys
} from "@/features/product/schemas/products-query.schema";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";
import {productCoverTypesLabels} from "@/features/product/constants/product-cover-types.constants";


interface CoverTypeFiltersProps {
    coverTypes: ProductCoverTypes[];
}

export function CoverTypeFilters({coverTypes}: CoverTypeFiltersProps) {
    const {searchParams, toggleParam} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Тип обкладинки</Heading>
            <div className="pl-1">
                {
                    coverTypes.map((coverType) => (
                        <div key={coverType} className="flex items-center gap-2">
                            <Checkbox
                                checked={searchParams.has(productsQueryKeys.coverTypes, coverType)}
                                onChange={(e) => toggleParam(productsQueryKeys.coverTypes, coverType, e.target.checked)}
                            />
                            <span>{productCoverTypesLabels[`${coverType}`]}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}