"use client"

import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";
import {Input} from "@/shared/components/ui/Input";
import {Heading} from "@/shared/components/ui/Heading";
import {Button} from "@/shared/components/ui/Button";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";


export function SearchFilters() {
    const {searchParams, changeSearchParam} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Пошук</Heading>
            <form
                action={changeSearchParam}
                className="flex flex-col items-start gap-2"
            >
                <Input
                    name={productsQueryKeys.search}
                    defaultValue={searchParams.get(productsQueryKeys.search) ?? ""}
                    placeholder="Пошук товарів"
                    padding="min"
                />
                <Button
                    type="submit"
                    text="ОК"
                    padding="min"
                />
            </form>
        </div>
    )
}