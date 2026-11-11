import {RegistrationForm} from "@/features/auth/components/RegistrationForm";


export default function RegistrationPage() {
    return (
        <section className="sm:w-xl md:w-2xl lg:w-4xl xl:w-6xl flex flex-col items-center justify-center p-4 bg-muted-background text-muted-foreground rounded-custom">
            <RegistrationForm/>
        </section>
    );
}