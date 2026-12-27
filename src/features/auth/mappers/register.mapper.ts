import {RegisterInput} from "@/features/auth/schemas/register.schema";
import {CreateUserDto} from "@/shared/api/dto";


export const toCreateUserDto = (registerInput: RegisterInput): CreateUserDto => {
    return {
        email: registerInput.email,
        password: registerInput.password,
        username: registerInput.username,
        firstname: registerInput.firstname,
        lastname: registerInput.lastname,
        phone: registerInput.phone,
        birthYear: registerInput.birthYear,
        isMarried: registerInput.isMarried
    }
}