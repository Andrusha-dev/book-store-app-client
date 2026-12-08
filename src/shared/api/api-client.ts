import {env} from "@/shared/config/env";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {convertErrorMessageToString} from "@/shared/utils/error.utils";


export const refreshAccessToken = async (): Promise<string | null> => {
    if (typeof window === 'undefined') return null;

    try {
        const response = await fetch(`${env.NEXT_PUBLIC_BACKEND_URL}/api/v1/auth/refresh`, {
            method: 'POST',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error('Failed to refresh token');
        }

        const {accessToken} = await response.json();
        localStorage.setItem('accessToken', accessToken);
        return accessToken;
    } catch (error) {
        //При невдалому рефреші, очищуєм токен і змінюєм статус користувача в store
        localStorage.removeItem('accessToken');
        useAuthStore.getState().setAuthStatus("guest");
        /*
        if (window.location.pathname !== '/login') {
            window.location.href = '/login';
        }
        */
        return null;
    }
};

//Кастомний клієнт fetch для orval (генерує лише помилки підключення)
export const customFetch = async <T>(url: string, options?: RequestInit): Promise<T> => {
    const isClient = typeof window !== 'undefined'; //Первіряєм чи ми на клієнті
    const token = isClient ? localStorage.getItem('accessToken') : null;//Якщо ми на клієнті, то витягуєм accessToken

    const headers = new Headers(options?.headers);
    //Якщо токен є, то вказуєм токен у заголовку
    if (token) {
        headers.set('Authorization', `Bearer ${token}`);
    }

    //Мережеві помилки летять далі як є
    let response = await fetch(`${env.NEXT_PUBLIC_BACKEND_URL}${url}`, {
        ...options,
        headers,
        credentials: 'include',
    });

    // Рефреш та перевірка токена виконуються лише на клієнті
    if (response.status === 401 && isClient) {
        const newAccessToken = await refreshAccessToken();

        if (newAccessToken) {
            headers.set('Authorization', `Bearer ${newAccessToken}`);
            //Мережеві помилки летять далі як є
            response = await fetch(`${env.NEXT_PUBLIC_BACKEND_URL}${url}`, {
                ...options,
                headers,
                credentials: 'include',
            });
        }
    }

    //Помилки парсинга json (наприклад, коли nginx присилає html) летять далі як є
    const body = await response.json();

    if (!response.ok) {
        throw new Error(convertErrorMessageToString(body.message));
    }

    return body as T;
};