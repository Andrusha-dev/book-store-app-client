import {UserProfile} from "@/features/account";

//Потрібен для серверних сторінок чи шаблонів, щоб сервер міг коректно здійснити пререндерінг, не маючи даних, які формуються на стороні клієнта (наприклад куки)
export const instant = false;

export default function AccountPage() {
    return (
        <section
            className="p-4 bg-muted-background text-muted-foreground rounded-custom"
        >
            <UserProfile/>
        </section>
    );
}