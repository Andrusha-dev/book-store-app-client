import {UserProfile} from "@/features/account";

//Потрібен для серверних сторінок чи шаблонів, якщо вони є захищеними і серверу не потрібно їх перевіряти
export const instant = false;

export default function AccountPage() {
    return (
        <section
            className="sm:w-xl md:w-2xl lg:w-4xl xl:w-6xl p-4 bg-muted-background text-muted-foreground rounded-custom"
        >
            <UserProfile/>
        </section>
    );
}