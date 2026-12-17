import "./Home.css";

export default function Home({ onOpenModal }) {
    return (
        <div className="home" id="home">
            <div className="wrap">
                <div className="section">
                    <div className="home__left">
                        <span>FRONTEND DEVELOPER</span>
                        <h1>Привет! <br /> Я  начинающий Frontend-разработчик</h1>
                        <p>Создаю современные и удобные веб-приложения с помощью <br /> HTML, CSS, JavaScript и React.</p>
                        <div className="home__actions">
                            <a href="#projects" className="home__actions-left">Мои проекты</a>
                            <button
                                type="button"
                                className="home__actions-right"
                                onClick={onOpenModal}
                            >
                                Связаться со мной
                            </button>
                        </div>
                    </div>

                    <div className="home__right neon">
                        <div className="code-line line-1">
                            <span className="purple">const</span> developer = {"{"}
                        </div>

                        <div className="code-line line-2">
                            <span className="gray">name:</span> "Павел",
                        </div>

                        <div className="code-line line-3">
                            <span className="gray">role:</span> "Frontend Developer",
                        </div>

                        <div className="code-line line-4">
                            <span className="gray">skills:</span> ["HTML", "CSS",
                            "JavaScript", "React"]
                        </div>

                        <div className="code-line line-5">
                            {"};"}
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}