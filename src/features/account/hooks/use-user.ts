import {useEffect, useState} from "react";
import {UserResponseDto} from "@/shared/api/dto";
import {useRouter} from "next/navigation";
import {useAuth} from "@/features/auth/hooks/use-auth";
import {userControllerFindMe} from "@/shared/api/services/user";


export function useUser() {
    const [user, setUser] = useState<UserResponseDto | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);



    useEffect(() => {
        const getUser = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const user = await userControllerFindMe();
                setUser(user);
            } catch (error) {
                setError((error as Error).message);
            } finally {
                setIsLoading(false);
            }
        }

        getUser();
    }, []);

    return {
        user,
        isLoading,
        error,
    }
}