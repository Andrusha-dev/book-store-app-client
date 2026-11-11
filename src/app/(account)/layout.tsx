import React from "react";
import {AuthGuard} from "@/features/auth/components/AuthGuard";
import {Header} from "@/shared/components/layout/Header";

export default function AccountLayout({children}: {children: React.ReactNode}) {
    return (
        <AuthGuard>
            {children}
        </AuthGuard>
    );
}