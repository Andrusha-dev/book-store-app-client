import {UserProfile} from "@/features/account";

//Потрібен для серверних сторінок чи шаблонів, щоб сервер не формував оболонку, а дозволив виконати її на стороні клієнта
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