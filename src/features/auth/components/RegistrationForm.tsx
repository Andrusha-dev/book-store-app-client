"use client"

import {useAuth} from "@/features/auth/hooks/use-auth";
import {useForm} from "react-hook-form";
import {CreateUserDto} from "@/shared/api/dto";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@/shared/components/ui/Input";
import {Button} from "@/shared/components/ui/Button";
import {RegisterInput, registerInputSchema} from "@/features/auth/schemas/register.schema";
import {Checkbox} from "@/shared/components/ui/Checkbox";
import {toCreateUserDto} from "@/features/auth/mappers/register.mapper";

export const RegistrationForm = () => {
  const auth = useAuth();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: {errors, isSubmitting},
  } = useForm({
    resolver: zodResolver(registerInputSchema)
  });

  const onSubmit = async (registerInput: RegisterInput) => {
    try {
      const dto: CreateUserDto = toCreateUserDto(registerInput);
      await auth.register(dto);
      reset();
    } catch (error) {
      setError("root", {message: (error as Error).message});
    }
  }

  return (
      <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col align-bottom gap-4 max-w-md bg-form-background text-form-foreground rounded-custom shadow-md p-6 "
      >
        <h2 className="text-xl font-bold text-center">Форма реєстрації</h2>
        { errors.root && <div className="p-3 text-sm bg-error-background text-error-foreground  rounded-custom">{errors.root.message}</div>}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <Input
              type="email"
              {...register("email")}
              placeholder="user@example.com"
          />
          {errors.email && <div className="text-xs text-error-foreground">{errors.email.message}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <Input
              type="password"
              {...register("password")}
              placeholder="••••••••"
          />
          {errors.password && <div className="text-xs text-error-foreground">{errors.password.message}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Username</label>
          <Input
              type="text"
              {...register("username")}
              placeholder="username"
          />
          {errors.username && <div className="text-xs text-error-foreground">{errors.username.message}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Ім&apos;я</label>
          <Input
              type="text"
              {...register("firstname")}
              placeholder="Ім'я"
          />
          {errors.firstname && <div className="text-xs text-error-foreground">{errors.firstname.message}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Прізвище</label>
          <Input
              type="text"
              {...register("lastname")}
              placeholder="Прізвище"
          />
          {errors.lastname && <div className="text-xs text-error-foreground">{errors.lastname.message}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Телефон</label>
          <Input
              type="text"
              {...register("phone")}
              placeholder="+380XXXXXXXXX"
          />
          {errors.phone && <div className="text-xs text-error-foreground">{errors.phone.message}</div>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Рік народження</label>
          <Input
              type="text"
              {...register("birthYear")}
              placeholder="1980"
              //Дозволяєм вводити лише десяткові цифри
              onChange={e => e.target.value = e.target.value.replace(/\D/, "")}
          />
          {errors.birthYear && <div className="text-xs text-error-foreground">{errors.birthYear.message}</div>}
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm font-medium mb-1 text-nowrap">Сімейний стан: одружений(заміжня)</label>
          <Checkbox
              type="checkbox"
              {...register("isMarried")}
          />
        </div>
        <Button
            type="submit"
            text="Створити"
            isLoading={isSubmitting}
            loadingText="...Відправка"
        />
      </form>
  );
}