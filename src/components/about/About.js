import "./About.css";

export default function About() {
    return (
        <div className="about" id="about">
            <div className="wrap">

                <div className="header__section">
                    <h2>Немного обо мне</h2>
                    <p>Коротко о моём подходе к разработке</p>
                </div>

                <div className="about__cards">
                    <div className="card neon">
                        <h3>Создаю современные и <br /> удобные веб-приложения</h3>
                        <p>Изучаю Frontend-разработку, работаю с HTML, CSS, JavaScript и React. Люблю разбираться в новых технологиях и превращать идеи в работающие проекты.</p>
                    </div>

                    <div className="card neon">
                        <span>МОЙ ФОКУС</span>
                        <h3>React · JavaScript · UI</h3>
                        <p>Развиваю навыки Frontend-разработки, создаю собственные проекты и совершенствую качество своего кода.</p>
                    </div>
                </div>

            </div>
        </div>
    )
}