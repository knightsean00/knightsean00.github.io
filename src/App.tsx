import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import Home from './routes/home/Home';
import NotFound from './routes/404/NotFound';
import CardDisplay from "./components/CardDisplay";

class App extends React.Component {
	render() {
		return (
			<Router>
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/projects" element={<CardDisplay type="project" />} />
					<Route path="/music" element={<CardDisplay type="music" />} />
					<Route path="*" element={<NotFound />} />
				</Routes>
			</Router>
		)
	}
}

export default App;
