import React from "react";
import { Link } from "react-router";

const Home: React.FC = () => {
	return (
		<div>
			Home page
			<Link to="users">Users</Link>
		</div>
	);
};

export default Home;
