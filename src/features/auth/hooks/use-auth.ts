"use client";

import { useRouter } from "next/navigation";
import {
    authControllerLoginWithCredentials, authControllerLogout, authControllerRegister, getAuthControllerGoogleAuthUrl,
} from "@/shared/api/services/auth";
import {AuthResponseDto, CreateUserDto, LoginDto} from "@/shared/api/dto";
import {useEffect, useState} from "react";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {env} from "@/shared/config/env";
import {useQueryClient} from "@tanstack/react-query";

export function useAuth() {
    const router = useRouter();
    const {setAuthStatus} = useAuthStore();
    const queryClient = useQueryClient();

    const register = async (dto: CreateUserDto) => {
        const response: AuthResponseDto = await authControllerRegister(dto);
        queryClient.clear();
        localStorage.setItem("accessToken", response.accessToken);
        setAuthStatus("authenticated");
        router.replace("/account");
    }

    const login = async (dto: LoginDto) => {
        const response: AuthResponseDto = await authControllerLoginWithCredentials(dto);
        queryClient.clear();
        localStorage.setItem("accessToken", response.accessToken);
        setAuthStatus("authenticated");
        router.replace("/account");
    }
    const loginWithGoogleOAuth = async () => {
        //Робимо редірект в браузері на ендпойнт сервера для google OAuth
        window.location.href = `${env.NEXT_PUBLIC_BACKEND_URL}${getAuthControllerGoogleAuthUrl()}`
    }

    const logout = async () => {
        try {
            await authControllerLogout();
        } catch {} //При збої очистки куки, глушим помилку, щоб решта локальних даних очистилась

        queryClient.clear();
        localStorage.removeItem("accessToken");
        setAuthStatus("guest");
        router.replace("/login");
    }


    return {
        register,
        login,
        loginWithGoogleOAuth,
        logout,
    }
}