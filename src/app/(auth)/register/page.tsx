import {RegistrationForm} from "@/features/auth/components/RegistrationForm";


export default function RegistrationPage() {
    return (
        <section className="flex flex-col items-center justify-center p-4 bg-muted-background text-muted-foreground rounded-custom">
            <RegistrationForm/>
        </section>
    );
}