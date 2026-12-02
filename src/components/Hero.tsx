import HeroField from "./HeroField";
import "./hero.scss";

export default function Hero() {
    return (
        <div className="box dark hero">
            <HeroField />
            <div className="hero-grid" aria-hidden="true" />
            <div className="wrap">
                <h1 className="welcome">Welcome</h1>
            </div>
        </div>
    );
}
