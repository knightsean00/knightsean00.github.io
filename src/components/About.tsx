import "./about.scss";

export default function About() {
    return (
        <div className="wrap section-pad">
            <div className="head">
                <h2>About</h2>
            </div>
            <div className="about">
                <p className="lead">Hi! My name is Sean.</p>
                <div className="body">
                    <p>
                        I'm a software engineer at Jump Trading, currently living and working in London. At MIT, I
                        studied Computation and Cognition. I've been interested in computer science for as long as I
                        can remember, but neuroscience was fairly new to me, and I'm always excited to learn more about
                        where the two fields meet and how each can inform the other.
                    </p>
                    <p>
                        In my spare time, you can find me cooking, playing volleyball, practicing piano and cello,
                        doing gymnastics, playing video games, and taking on a whole host of other side adventures!
                    </p>
                </div>
            </div>
        </div>
    );
}
