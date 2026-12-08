"use client"

import {Heading} from "@/shared/components/ui/Heading";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";

interface LanguageFiltersProps {
    languages: string[];
}

export function LanguageFilters({languages}: LanguageFiltersProps) {
    const {searchParams, toggleParam} = useProductUrlParams();

    return (
        <div className="border-b border-border pb-2">
            <Heading headingSize="h3">Мова</Heading>
            <div className="pl-1 max-h-24 overflow-y-auto scrollbar-track-transparent scrollbar-thumb-border/50 scrollbar-thin">
                {
                    languages.map((language) => (
                        <div key={language} className="flex items-center gap-2">
                            <Checkbox
                                checked={searchParams.has(productsQueryKeys.languages, language)} //Привязуєм значення чекбокса до конкретного значення параметра url
                                onChange={(e) => toggleParam(productsQueryKeys.languages, language, e.target.checked)}
                            />
                            <span>{language}</span>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}