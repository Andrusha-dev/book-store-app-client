import {usePathname, useRouter, useSearchParams} from "next/navigation";
import {ProductsQuery, productsQueryKeys, productsQuerySchema} from "@/features/product/schemas/products-query.schema";

export const useProductUrlParams = () => {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    const router = useRouter();
    const pathName = usePathname();

    //Метод для очищення усіх параметрів
    const resetParams = () => {
        router.replace(pathName);
    }

    //Метод для очищення параметра/групи параметрів по ключу
    const resetParam = (key: string) => {
        params.delete(key);
        params.set(productsQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    }
    //Метод, для зміни параметра search
    const changeSearchParam = (formData: FormData) => {
        const search = formData.get(productsQueryKeys.search) as string;

        if(search === "") {
            resetParam(productsQueryKeys.search);
            return;
        }

        params.set(productsQueryKeys.search, search);
        params.set(productsQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    }
    //Метод для зміни параметрів minPrice, maxPrice
    const changePriceRange = (formData: FormData) => {
        //Отримуєм значення полів форми по атрибуту name.
        let minPrice = formData.get(productsQueryKeys.minPrice) as string;
        let maxPrice = formData.get(productsQueryKeys.maxPrice) as string;


        if(Number(minPrice) < 0 || minPrice === "") {
            minPrice = "0"
        }

        if(Number(maxPrice) < 0 || maxPrice === "") {
            maxPrice = "0"
        }

        params.set(productsQueryKeys.minPrice, minPrice);
        params.set(productsQueryKeys.maxPrice, maxPrice);
        params.set(productsQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    }

    //Метод, для зміни параметрів-чекбоксів
    const toggleParam = (key: keyof ProductsQuery, value: string, isChecked: boolean) => {
        isChecked
            ? params.append(key, value)
            : params.delete(key, value);

        params.set(productsQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    }

    return {
        searchParams,
        changeSearchParam,
        resetParams,
        resetParam,
        changePriceRange,
        toggleParam
    };
}