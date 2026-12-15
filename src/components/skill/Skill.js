import "./Skill.css";
import html from "./img/html.svg";
import css from "./img/css.svg";
import js from "./img/javascript.svg";
import react from "./img/react.svg";
import git from "./img/git.svg";
import github from "./img/github.svg";
import responsive from "./img/responsive.svg";
import figma from "./img/figma.svg";

export default function Skill() {
    return (
        <div className="skill" id="skill">
            <div className="wrap"> 
                <div className="header__section">
                    <h2>Мои навыки</h2>
                    <p>Технологии, с которыми я работаю и развиваюсь</p>
                </div>

                <div className="skill__cards">
                    <div className="card__skill neon">
                        <img src={html} alt="HTML5" />
                        <p>HTML5</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={css} alt="CSS3" />
                        <p>CSS3</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={js} alt="JavaScript" />
                        <p>JavaScript</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={react} alt="React" />
                        <p>React</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={git} alt="Git" /> 
                        <p>Git</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={github} alt="GitHub" />
                        <p>GitHub</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={responsive} alt="Responsive Design" />
                        <p>Responsive Design</p>
                    </div>
                    <div className="card__skill neon">
                        <img src={figma} alt="Figma" />
                        <p>Figma</p>
                    </div>
                </div>
            </div>
        </div>
    )
}