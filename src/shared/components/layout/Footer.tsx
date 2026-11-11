import { FaFacebookSquare, FaInstagramSquare, FaGithubSquare } from "react-icons/fa";


export function Footer() {

    return (
        <footer className="flex items-center justify-center bg-footer-background text-footer-foreground">
            <section className="sm:w-xl md:w-2xl lg:w-4xl xl:w-6xl flex items-center justify-center gap-8 p-2">
                <div>
                    <h3 className="text-xl font-bold">Контакти</h3>
                    <span><b>Адреса: </b>м. Вінниця, вул. Котляревського, 328/4</span><br/>
                    <span><b>Телефон: </b>+38(098)123-45-67, +38(044)12-34-56</span><br/>
                </div>
                <div>
                    <h3 className="text-xl font-bold">Ми в соцмережах</h3>
                    <nav>
                        <a className="inline-block"
                           href="https://www.facebook.com"
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                            <FaFacebookSquare className="w-8 h-8 mr-2"/>
                        </a>
                        <a className="inline-block"
                           href="https://www.instagram.com"
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                            <FaInstagramSquare className="w-8 h-8 mr-2"/>
                        </a>
                        <a className="inline-block"
                           href="https://www.github.com"
                           target="_blank"
                           rel="noopener noreferrer"
                        >
                            <FaGithubSquare className="w-8 h-8 mr-2"/>
                        </a>
                    </nav>
                </div>
                <p>&copy; Всі права захищено</p>
            </section>
        </footer>
    )
}