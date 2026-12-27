"use client"

import {PageLoader} from "@/shared/components/ui/PageLoader";
import {ErrorMessage} from "@/shared/components/ui/ErrorMessage";
import {useAuth} from "@/features/auth/hooks/use-auth";
import {userControllerFindMe, useUserControllerFindMe} from "@/shared/api/services/user";
import {Button} from "@/shared/components/ui/Button";
import {useEffect, useState} from "react";
import {UserResponseDto} from "@/shared/api/dto";
import {useRouter} from "next/navigation";
import {Heading} from "@/shared/components/ui/Heading";
import {useUser} from "@/features/account/hooks/use-user";

export function UserProfile() {
    /*
    const {data: user, isLoading, error, refetch} = useUserControllerFindMe();
    const {logout} = useAuth();

    if(isLoading) {
        return <PageLoader/>
    }

    if(error) {
        return <ErrorMessage message={convertErrorMessageToString(error.message)} onRetry={refetch} />
    }
    */


    const {user, isLoading, error} = useUser();
    const {logout} = useAuth();

    if(isLoading) {
        return <PageLoader/>
    }

    if(error) {
        return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    }

    return (
        <div className="rounded-custom bg-card-background text-card-foreground p-4">
            <Heading headingSize="h3">Ваша персональна інформація</Heading>
            <p>
                <span><b>ID:</b> {user?.id}</span><br/>
                <span><b>Email:</b> {user?.email}</span><br/>
                <span><b>Username:</b> {user?.username}</span><br/>
                <span><b>Ім&apos;я:</b> {user?.firstname}</span><br/>
                <span><b>Прізвище:</b> {user?.lastname}</span><br/>
                <span><b>Телефон:</b> {user?.phone}</span><br/>
                <span><b>Рік народження:</b> {user?.birthYear}</span><br/>
                <span><b>Одружений(на):</b> {user?.isMarried ? "Так" : "Ні"}</span><br/>
                <span><b>Дата створення облікового запису:</b> {user?.createdAt && new Date(user.createdAt).toLocaleDateString()}</span><br/>
                <span><b>Дата оновлення облікового запису:</b> {user?.updatedAt && new Date(user.updatedAt).toLocaleDateString()}</span><br/>
            </p>
            <Button
                text="Вийти"
                onClick={logout}
            />
        </div>
    )
}