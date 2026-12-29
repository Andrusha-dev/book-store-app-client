"use client";

import { useRouter } from "next/navigation";
import {
    authControllerLoginWithCredentials, authControllerLogout,
    authControllerRefresh, authControllerRegister, getAuthControllerGoogleAuthUrl,
} from "@/shared/api/services/auth";
import {CreateUserDto, LoginDto} from "@/shared/api/dto";
import {useAuthStore} from "@/features/auth/store/auth.store";
import {env} from "@/shared/config/env";
import {useState} from "react";

export function useAuth() {
    const router = useRouter();
    const {setAuthStatus} = useAuthStore();

    const register = async (dto: CreateUserDto) => {
        await authControllerRegister(dto);
        setAuthStatus("authenticated");
        router.replace("/account");
    }

    const login = async (dto: LoginDto) => {
        await authControllerLoginWithCredentials(dto);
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
        } catch {} //При збої очистки куки, глушим помилку, щоб очистити статус в глобальному стейті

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