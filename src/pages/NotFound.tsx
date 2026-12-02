import "../common/main.scss";
import "./404.scss";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function NotFound() {
    return (
        <>
            <Header />
            <main className="box dark notfound">
                <h1 className="notfound-code">404</h1>
                <p className="mono">Page not found</p>
                <a className="tlink mono notfound-home" href="/">Back home</a>
            </main>
            <Footer />
        </>
    );
}
