"use client"

import {Heading} from "@/shared/components/ui/Heading";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";
import {Input} from "@/shared/components/ui/Input";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {Button} from "@/shared/components/ui/Button";


interface PriceFiltersProps {
    minPrice: number;
    maxPrice: number;
}

export function PriceFilters({minPrice, maxPrice}: PriceFiltersProps) {
    const {searchParams, changePriceRange} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Ціна (грн)</Heading>
            <form
                action={changePriceRange}
                className="flex flex-col items-start gap-2"
            >
                <div>
                    <span>від</span>
                    <Input
                        name={productsQueryKeys.minPrice}
                        defaultValue={searchParams.get(productsQueryKeys.minPrice) ?? minPrice}
                        placeholder={minPrice.toString()}
                        //Дозволяєм вводити лише десяткові цифри
                        onChange={e => e.target.value = e.target.value.replace(/\D/, "")}
                        padding="min"
                    />
                </div>
                <div>
                    <span>до</span>
                    <Input
                        name={productsQueryKeys.maxPrice}
                        defaultValue={searchParams.get(productsQueryKeys.maxPrice) ?? maxPrice}
                        placeholder={maxPrice.toString()}
                        //Дозволяєм вводити лише десяткові цифри
                        onChange={e => e.target.value = e.target.value.replace(/\D/, "")}
                        padding="min"
                    />
                </div>
                <Button
                    type="submit"
                    text="OK"
                    padding="min"
                />
            </form>
        </div>
    )
}