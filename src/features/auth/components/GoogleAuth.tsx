import logo from "@/shared/assets/google-logo.png";
import Image from "next/image";
import {useAuth} from "@/features/auth/hooks/use-auth";

//Компонент для автентифікації через google OAuth. Викликається в компоненті форми логіну
export function GoogleAuth() {
    const {loginWithGoogleOAuth} = useAuth();

    return (
        <div className="flex items-center gap-2">
            <span>Увійти через</span>
            <div
                onClick={loginWithGoogleOAuth}
                className="inline-block cursor-pointer bg-white hover:bg-amber-100 rounded-custom"
            >
                <Image src={logo} alt="google" height={30} loading="eager"/>
            </div>

        </div>
    )
}