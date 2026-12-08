import {ProductFiltersResponseDto} from "@/shared/api/dto";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {Input} from "@/shared/components/ui/Input";
import {ProductsQuery, productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {Button} from "@/shared/components/ui/Button";
import {useProductUrlParams} from "@/features/product/hooks/use-product-url-params";
import {Heading} from "@/shared/components/ui/Heading";
import {SelectedFilters} from "@/features/product/components/ProductFilters/SelectedFilters";
import {PriceFilters} from "@/features/product/components/ProductFilters/PriceFilters";
import {AuthorFilters} from "@/features/product/components/ProductFilters/AuthorFilters";
import {PublisherFilters} from "@/features/product/components/ProductFilters/PublisherFilters";
import {CategoryFilters} from "@/features/product/components/ProductFilters/CategoryFilters";
import {CoverTypeFilters} from "@/features/product/components/ProductFilters/CoverTypeFilters";
import {LanguageFilters} from "@/features/product/components/ProductFilters/LanguageFilters";
import {SearchFilters} from "@/features/product/components/ProductFilters/SearchFilters";


interface ProductFiltersProps {
    filters: ProductFiltersResponseDto;
}

export function ProductFilters({filters}: ProductFiltersProps) {
    return (
        <section
            className="w-55 bg-card-background text-card-foreground rounded-custom p-2 shadow-md shadow-shadow"
        >
            <SelectedFilters/>
            <SearchFilters/>
            <PriceFilters minPrice={filters.minPrice} maxPrice={filters.maxPrice}/>
            <AuthorFilters authors={filters.authors}/>
            <PublisherFilters publishers={filters.publishers}/>
            <CategoryFilters categories={filters.categories}/>
            <CoverTypeFilters coverTypes={filters.coverTypes}/>
            <LanguageFilters languages={filters.languages}/>
        </section>
    );
}