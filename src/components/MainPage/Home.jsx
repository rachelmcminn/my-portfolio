import spadeBlue from "../../assets/img/spade-blue.png";
import { Link } from "react-router-dom";
import Button from "../Button/Button";

export const Home = () => {
  return (
    <div id="home">
      <img src={spadeBlue} alt="Spade Blue" />
      <div className="page-title">hi, i'm rachel</div>
      <div className="page-subtitle">
        software engineer & creative technologist
      </div>

      <div className="home-text">
        I'm a problem solver at heart and a lifelong observer of human nature. I
        strive to create online spaces that are intuitive, accessible and
        enjoyable to experience.
      </div>
      <div className="hero-actions">
        <Link to="/#about" className="hero-more">
          read more about me <span aria-hidden="true">↓</span>
        </Link>
        <Link to="/#projects" className="hero-more-secondary">
          <i>or view my work</i>
        </Link>
      </div>
    </div>
  );
};
