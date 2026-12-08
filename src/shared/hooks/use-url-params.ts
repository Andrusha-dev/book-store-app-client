import {useRouter, useSearchParams} from "next/navigation";

//Кастомний хук для отримання та зміни параметрів url
export function useUrlParams () {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams.toString());
    const router = useRouter();

    /*
    //Метод для створення/оновлення параметрів url
    const createUrlParams = (changes: Record<string, string | string[]>) => {
        for (const [key, value] of Object.entries(changes)) {
            params.delete(key);

            if(Array.isArray(value)) {
                value.forEach(v => params.append(key, v));
            } else {
                params.append(key, value);
            }
        }

        return `?${params}`;
    }
     */

    const redirectToUrlParams = () => {
        router.replace(`?${params}`);
    }

    const setParam = (key: string, value: string): string => {
        params.set(key, value);
        return `?${params}`;
    }

    const appendParam = (key: string, value: string): string => {
        params.append(key, value);
        return `?${params}`;
    }

    const deleteParam = (key: string, value: string): string => {
        params.delete(key, value);
        return `?${params}`;
    }

    return {redirectToUrlParams, setParam, appendParam, deleteParam};
}