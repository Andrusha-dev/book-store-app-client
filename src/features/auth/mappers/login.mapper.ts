import {LoginInput} from "@/features/auth/schemas/login.schema";
import {LoginDto} from "@/shared/api/dto";


export const toLoginDto = (loginInput: LoginInput): LoginDto => {
    return {
        email: loginInput.email,
        password: loginInput.password
    }
}