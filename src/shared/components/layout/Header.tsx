"use client"

import Link from "next/link";
import {ThemeToggle} from "@/shared/components/ui/ThemeToggle";
import logo from "@/shared/assets/book-store-logo.png"
import Image from "next/image";
import {House, UserCheck, LayoutList, ShoppingBasket, BookOpen, UserGroup, ClipboardPenLine} from "lucide-react"
import {useAuthStore} from "@/features/auth/store/auth.store";


export function Header() {
    const {authStatus} = useAuthStore();

    return (
        <header className="flex justify-center bg-header-background">
            <section className="sm:w-xl md:w-2xl lg:w-4xl xl:w-6xl flex items-center justify-between px-2">
                <div>
                    <Image src={logo} alt="Logo" height={60} loading="eager"/>
                </div>
                <nav>
                    <ul className="flex items-center">
                        <li>
                            <Link href="/" className="inline-block hover:bg-header-hover-background p-5">
                                <House className="inline-block mr-2"/>
                                <span>Домашня сторінка</span>
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={authStatus === "authenticated" ? "/account" : "/login"}
                                className="inline-block hover:bg-header-hover-background p-5"
                            >
                                <UserCheck className="inline-block mr-2"/>
                                {authStatus === "authenticated" ? <span>Аккаунт</span> : <span>Вхід/Реєстрація</span>}
                            </Link>
                        </li>
                        <li className="group relative">
                            <div className="inline-block hover:bg-header-hover-background p-5 cursor-pointer">
                                <BookOpen className="inline-block mr-2"/>
                                <span>Каталог книг</span>
                            </div>
                            <ul className="absolute left-0 top-full z-30 hidden group-hover:block w-max bg-header-background rounded-custom shadow-md shadow-shadow">
                                <li>
                                    <Link href="/categories" className="block hover:bg-header-hover-background hover:shadow-md hover:shadow-shadow p-5 rounded-custom">
                                        <LayoutList className="inline-block mr-2"/>
                                        <span>Категорії книг</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/authors" className="block hover:bg-header-hover-background hover:shadow-md hover:shadow-shadow p-5 rounded-custom">
                                        <UserGroup className="inline-block mr-2"/>
                                        <span>Автори</span>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/publishers" className="block hover:bg-header-hover-background hover:shadow-md hover:shadow-shadow p-5 rounded-custom">
                                        <ClipboardPenLine className="inline-block mr-2"/>
                                        <span>Видавництва</span>
                                    </Link>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <Link href="/cart" className="inline-block hover:bg-header-hover-background p-5">
                                <ShoppingBasket className="inline-block mr-2"/>
                                <span>Кошик</span>
                            </Link>
                        </li>
                    </ul>
                </nav>
                <ThemeToggle/>
            </section>
        </header>

    )
}