import {env} from "@/shared/config/env";
import {useAuthStore} from "@/features/auth/store/auth.store";


const refreshAccessToken = async (): Promise<boolean> => {
    if (typeof window === 'undefined') return false;

    try {
        const response = await fetch(`${env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/refresh`, {
            method: 'POST',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to refresh token');
        }

        return true;
    } catch (error) {
        //При невдалому рефреші, змінюєм статус користувача в store
        useAuthStore.getState().setAuthStatus("guest");

        return false;
    }
};

//Кастомний клієнт fetch для orval (генерує лише помилки підключення)
export const customFetch = async <T>(url: string, options?: RequestInit): Promise<T> => {
    const isClient = typeof window !== 'undefined'; //Первіряєм чи ми на клієнті

    //Виконуємо запит. Якщо запит з клієнта, то надсилатимуться куки з токенами, а серверні компоненти у нас публічні, тому запити з них не потребують токенів
    let response = await fetch(`${env.NEXT_PUBLIC_BACKEND_URL}${url}`, {
        ...options,
        credentials: 'include',
    });

    // Рефреш та перевірка токена виконуються лише на клієнті
    if (response.status === 401 && isClient) {
        const isRefreshed = await refreshAccessToken();

        if (isRefreshed) {
            response = await fetch(`${env.NEXT_PUBLIC_BACKEND_URL}${url}`, {
                ...options,
                credentials: 'include',
            });
        }
    }

    //Помилки парсинга json (наприклад, коли nginx присилає html) летять далі як є
    const body = await response.json();

    if (!response.ok) {
        throw new Error(body.message);
    }

    return body as T;
};