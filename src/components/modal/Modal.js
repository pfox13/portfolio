import { useEffect } from "react";
import github from "../skill/img/github.svg";
import tg from "../contact/img/tg.svg";
import mail from "../contact/img/mail.svg";
import "./Modal.css";

export default function Modal({ onClose }) {
    useEffect(() => {
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const closeEsc = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", closeEsc);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", closeEsc);
        };
    }, [onClose]);

    const closeOutside = (event) => {
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    return (
        <div
            className="modal-overlay"
            onClick={closeOutside}
            role="presentation"
        >
            <section
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
            >
                <button
                    className="modal__close"
                    type="button"
                    aria-label="Закрыть окно"
                    onClick={onClose}
                >
                    ×
                </button>
                <h2 id="modal-title">Мои контакты</h2>
                <p>Выберите удобный способ связаться со мной</p>
                <div className="modal__links">
                    <a href="https://github.com/pfox13" target="_blank" rel="noopener noreferrer">
                        <img src={github} alt="" />
                        GitHub
                    </a>
                    <a href="https://t.me/pavel_horev" target="_blank" rel="noopener noreferrer">
                        <img src={tg} alt="" />
                        Telegram
                    </a>
                    <a href="mailto:horevpavel25@gmail.com">
                        <img src={mail} alt="" />
                        Email
                    </a>
                </div>
            </section>
        </div>
    );
}
