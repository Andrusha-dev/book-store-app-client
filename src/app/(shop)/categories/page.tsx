import {CategoryList} from "@/features/category/components/CategoryList";
import {getCategories} from "@/features/category/api/category.clients";
import {CategoryResponseDto} from "@/shared/api/dto";


export default async function CategoriesPage() {
    const categories: CategoryResponseDto[] = await getCategories();

    return (
        <section className="p-2 bg-muted-background text-muted-foreground rounded-custom">
            <CategoryList categories={categories}/>
        </section>
    )
}