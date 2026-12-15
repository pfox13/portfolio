import "./Projects.css";
import todoapp from "./img/todoapp.png";
import roboschool from "./img/roboschool.png";
import kmarketer from "./img/kmarketer.png"

export default function Projects() {
    return (
        <div className="projects" id="projects">
            <div className="wrap">

                <div className="header__section">
                    <h2>Мои проекты</h2>
                    <p>Некоторые из моих последних работ</p>
                </div>

                <div className="projects__cards">

                    <div className="card neon">
                        <img src={todoapp} alt="Todo App" />
                        <h3>Todo App</h3>
                        <div className="card__content">
                            <p>Приложение для управления задачами с возможностью добавления, удаления и отметки выполненных дел</p>
                            <span>HTML</span> <span>CSS</span> <span>JavaScript</span> 
                            <div className="card__content-actions">
                                <a href="https://pfox13.github.io/todoapp/" target="_blank" rel="noopener noreferrer">Live Demo</a> <a href="https://github.com/pfox13/todoapp" target="_blank" rel="noopener noreferrer">GitHub</a>
                            </div>
                        </div>
                    </div>

                    <div className="card neon">
                        <img src={roboschool} alt="Robo School" />
                        <h3>Robo School</h3>
                        <div className="card__content">
                            <p>Robo School — учреждение для формирования кадрового педагогического резерва в сфере робототехники</p>
                            <span>React</span> <span>CSS</span> <span>JavaScript</span>
                            <div className="card__content-actions">
                                <a href="https://pfox13.github.io/robo_school/" target="_blank" rel="noopener noreferrer">Live Demo</a> <a href="https://github.com/pfox13/robo_school" target="_blank" rel="noopener noreferrer">GitHub</a>
                            </div>
                        </div>
                    </div>

                    <div className="card neon">
                        <img src={kmarketer} alt="KMarketer" />
                        <h3>KMarketer</h3>
                        <div className="card__content">
                            <p>Корпоративный сайт консалтинговой компании с формой записи на консультацию, информацией об услугах</p>
                            <span>HTML</span> <span>CSS</span> <span>JavaScript</span> 
                            <div className="card__content-actions">
                                <a href="https://pfox13.github.io/kmarketer/" target="_blank" rel="noopener noreferrer">Live Demo</a> <a href="https://github.com/pfox13/kmarketer" target="_blank" rel="noopener noreferrer">GitHub</a>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    )
}