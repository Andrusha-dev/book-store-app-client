import {ThemeProvider} from "next-themes";
import {AuthProvider} from "@/features/auth/components/AuthProvider";


//Глобальний провайдер для підключення в кореневому шаблоні
export function Providers({children}: {children: React.ReactNode}) {
    return (
        //Провайдер, який додає чи прибирає клас dark в тег html, при перемиканні теми
        <ThemeProvider attribute="class" defaultTheme="dark">
            {/*Кастомний провайдер, який потрібен для автоматичного рефрешу токенів та ініціалізації статусу автентифікації в сторі при ререндері додатку*/}
            <AuthProvider>
                {children}
            </AuthProvider>
        </ThemeProvider>
    );
}