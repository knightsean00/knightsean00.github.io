import React from "react";
import "../common/main.scss";
import Card from "./Card";
import music from "../common/music";
import projects from "../common/projects";
import { CardType } from "../types";


interface Props {
    type: CardType;
}

class CardDisplay extends React.Component<Props> {
    render() {

        return (
            <div className="container">
                <div className="card-container">
                    <a className="no-underline white pb-5 pt-3" href="/"><h2>Home</h2></a>
                    {
                        this.props.type === "music"
                            ? music.map(i => <Card key={i.name} type="music" data={i} color="black" />)
                            : projects.map(i => <Card key={i.name} type="project" data={i} color="black" />)
                    }
                </div>
            </div>
        )
    }
}

export default CardDisplay;
