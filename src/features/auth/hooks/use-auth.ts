"use client";

import { useRouter } from "next/navigation";
import {
    authControllerLoginWithCredentials,
} from "@/shared/api/services/auth";
import {AuthResponseDto, LoginDto} from "@/shared/api/dto";
import {useEffect, useState} from "react";
import {useAuthStore} from "@/features/auth/store/auth.store";

export function useAuth() {
    const router = useRouter();
    const {authStatus, setAuthStatus} = useAuthStore();

    useEffect(() => {
        setAuthStatus(localStorage.getItem("accessToken") ? "authenticated" : "guest");
    }, [setAuthStatus])

    const login = async (dto: LoginDto) => {
        const response: AuthResponseDto = await authControllerLoginWithCredentials(dto);
        localStorage.setItem("accessToken", response.accessToken);
        setAuthStatus("authenticated");
        router.replace("/account");
    }

    const logout = () => {
        localStorage.removeItem("accessToken");
        setAuthStatus("guest");
        router.replace("/login");
    }
    return {
        login,
        logout,
        authStatus,
    }

    /*
    const router = useRouter();

    const login = async (dto: LoginDto) => {
        const response: AuthResponseDto = await authControllerLoginWithCredentials(dto);
        localStorage.setItem("accessToken", response.accessToken);
        router.replace("/account");
    }

    const logout = () => {
        localStorage.removeItem("accessToken");
        router.replace("/login");
    }

    const isAuthenticated = () => {
        if (typeof window === "undefined") return false;
        return Boolean(localStorage.getItem("accessToken"));
    };

    return {
        login,
        logout,
        isAuthenticated,
    }
     */

}