"use client"


import {useState} from "react";
import {useForm} from "react-hook-form";
import {LoginDto} from "@/shared/api/dto";
import {zodResolver} from "@hookform/resolvers/zod";
import {useAuth} from "@/features/auth/hooks/use-auth";
import {convertErrorMessageToString} from "@/shared/utils/error.utils";
import {PageLoader} from "@/shared/components/ui/PageLoader";
import {Input} from "@/shared/components/ui/Input";
import {Button} from "@/shared/components/ui/Button";
import Link from "next/link";
import Image from "next/image";
import {GoogleAuth} from "@/features/auth/components/GoogleAuth";



//Компонент форми логіну
export function LoginForm() {
    const {login} = useAuth();
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting}
    } = useForm<LoginDto>({
        resolver: zodResolver(LoginDto),
        defaultValues: {
            email: "",
            password: ""
        }
    });

    const onSubmit = async (data: LoginDto) => {
        setServerError(null);

        try {
            await login(data); //Здійснюєм логін
        } catch(error) {
            setServerError(convertErrorMessageToString((error as Error).message));
        }
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col align-bottom gap-4 max-w-md mx-auto bg-form-background text-form-foreground rounded-custom shadow-md p-6 "
        >
            <h2 className="text-xl font-bold text-center">Форма автентифікації</h2>

            {serverError && <div className="p-3 text-sm text-red-600 bg-red-100 rounded-md">{serverError}</div>}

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
                {errors.password && (
                    <span className="text-xs text-red-500 mt-1 block">{errors.password.message}</span>
                )}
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