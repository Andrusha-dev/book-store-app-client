import {useRouter, useSearchParams} from "next/navigation";
import {productsQueryKeys} from "@/features/product/schemas/products-query.schema";
import {authorsQueryKeys} from "@/features/author/schemas/authors-query.schema";


export const usePublisherUrlParams = () => {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    const router = useRouter();

    //Метод, для зміни параметра search
    const changeSearchParam = (formData: FormData) => {
        const search = formData.get(productsQueryKeys.search) as string;

        if(search === "") {
            params.delete(authorsQueryKeys.search);
            params.set(productsQueryKeys.pageNo, "0");
            router.replace(`?${params}`);
            return;
        }

        params.set(productsQueryKeys.search, search);
        params.set(productsQueryKeys.pageNo, "0");
        router.replace(`?${params}`);
    }


    return {
        searchParams,
        changeSearchParam,
    };
}