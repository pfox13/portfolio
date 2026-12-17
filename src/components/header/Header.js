import { useEffect, useState } from "react";
import "./Header.css";

export default function Header({ onOpenModal }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        if (!isMenuOpen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const closeOnDesktop = () => {
            if (window.innerWidth > 768) {
                setIsMenuOpen(false);
            }
        };
        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener("resize", closeOnDesktop);
        window.addEventListener("keydown", closeOnEscape);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("resize", closeOnDesktop);
            window.removeEventListener("keydown", closeOnEscape);
        };
    }, [isMenuOpen]);

    const closeMenu = () => setIsMenuOpen(false);

    return (
        <header className="header">
            <div className="wrap">
                <div className="section">
                    <span className="header__logo">Portfolio</span>
                    <nav className="header__nav">
                        <button
                            className={`header__menu-button${isMenuOpen ? " is-open" : ""}`}
                            type="button"
                            aria-label={isMenuOpen ? "Закрыть меню" : "Открыть меню"}
                            aria-expanded={isMenuOpen}
                            aria-controls="header-menu"
                            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                        >
                            <span />
                            <span />
                            <span />
                        </button>
                        <ul
                            id="header-menu"
                            className={`header__list${isMenuOpen ? " is-open" : ""}`}
                        >
                            <li><a href="#home" onClick={closeMenu}>Главная</a></li>
                            <li><a href="#about" onClick={closeMenu}>Обо мне</a></li>
                            <li><a href="#skill" onClick={closeMenu}>Навыки</a></li>
                            <li><a href="#projects" onClick={closeMenu}>Проекты</a></li>
                            <li><a href="#contact" onClick={closeMenu}>Контакты</a></li>
                        </ul>
                        <button
                            className="header__cta"
                            type="button"
                            onClick={onOpenModal}
                        >
                            Связаться
                        </button>
                    </nav>
                </div>
            </div>
        </header>
    );
}