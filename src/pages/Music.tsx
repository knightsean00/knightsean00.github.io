import Header from "../components/Header";
import Footer from "../components/Footer";
import MusicSection from "../components/MusicSection";
import music from "../common/music";
import "../common/main.scss";

export default function Music() {
    return (
        <>
            <Header />
            <main className="page-top">
                <MusicSection items={music} total={music.length} />
            </main>
            <Footer />
        </>
    );
}
