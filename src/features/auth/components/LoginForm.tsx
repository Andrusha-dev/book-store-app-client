"use client"


import {useState} from "react";
import {useForm} from "react-hook-form";
import {LoginDto} from "@/shared/api/dto";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAuth} from "@/features/auth/hooks/use-auth";
import {PageLoader} from "@/shared/components/ui/PageLoader";
import {Input} from "@/shared/components/ui/Input";
import {Button} from "@/shared/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import {GoogleAuth} from "@/features/auth/components/GoogleAuth";
import {LoginInput, loginInputSchema} from "@/features/auth/schemas/login.schema";
import {toLoginDto} from "@/features/auth/mappers/login.mapper";



//Компонент форми логіну
export function LoginForm() {
    const {login} = useAuth();

    const {
        register, //звязує поле форми з полем отриманого обєкта
        handleSubmit, //обробник події відправки форми
        reset, //скидає вміст полів форми
        setError, //встановлює помилки полів форми чи відповіді сервера
        formState: {errors, isSubmitting}, //обєкт стану (помилки, стану відправки)
    } = useForm({
        resolver: zodResolver(loginInputSchema)
    });


    const onSubmit = async (loginInput: LoginInput): Promise<void> => {
        try {
            const dto: LoginDto = toLoginDto(loginInput);
            await login(dto);
            reset();
        } catch (error) {
            setError("root", {message: (error as Error).message});
        }
    }


    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col align-bottom gap-4 max-w-md bg-form-background text-form-foreground rounded-custom shadow-md p-6 "
        >
            <h2 className="text-xl font-bold text-center">Форма автентифікації</h2>
            {errors.root && <div className="p-3 text-sm bg-error-background text-error-foreground  rounded-custom">{errors.root.message}</div>}
            <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <Input
                    type="email"
                    {...register("email")}
                    placeholder="user@example.com"
                />
                {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email.message}</span>}
            </div>
            <div>
                <label className="block text-sm font-medium mb-1">Пароль</label>
                <Input
                    type="password"
                    {...register('password')} // Те ж саме для пароля
                    placeholder="••••••••"
                />
                {errors.password && <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>}
            </div>
            <Button
                type="submit"
                text="Увійти"
                isLoading={isSubmitting}
                loadingText="...Вхід"
            />
            <GoogleAuth/>
            <div className="text-sm">
                <span>Не зареєстровані? </span>
                <Link href="/register" className="text-blue-600 underline">Зареєструватись</Link>
            </div>
        </form>
    );
}