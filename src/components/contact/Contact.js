import './Contact.css';
import github from "../skill/img/github.svg";
import tg from "./img/tg.svg";
import mail from "./img/mail.svg";

export default function Contact({ onOpenModal }) {
    return (
        <div className="contact" id='contact'>
            <div className="wrap">
                <div className="header__section">
                    <h2>Давайте создадим что-то класное!</h2>
                    <p>Открыт к стажировкам, интересным задачам и сотрудничеству</p>
                </div>
                <div className="contact__content">
                    <button type="button" onClick={onOpenModal}>Написать мне</button>
                    <div className="contact__socials">
                        <a href="https://github.com/pfox13" target='_blank' rel="noopener noreferrer"><img src={github} alt="" /> GitHub</a>
                        <a href="https://t.me/pavel_horev" target='_blank' rel="noopener noreferrer"><img src={tg} alt="" /> Telegram</a>
                        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=horevpavel25@gmail.com" target='_blank' rel="noopener noreferrer"><img src={mail} alt="" /> Email</a>
                    </div>
                </div>

            </div>
        </div>
    )
}