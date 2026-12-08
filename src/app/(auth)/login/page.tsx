import {LoginForm} from "@/features/auth";


export default function LoginPage() {
    return (
        <section className="flex flex-col items-center justify-center p-4 bg-muted-background text-muted-foreground rounded-custom">
            <LoginForm/>
        </section>

    )
}