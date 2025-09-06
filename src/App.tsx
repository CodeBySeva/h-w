import { Route, Routes } from "react-router";
import Layout from "./components/layout/layout";
import Home from "./components/pages/Home";
import Login from "./components/pages/Login";
import Users from "./components/pages/Users";
import User from "./components/pages/User";

function App() {
	return (
		<Routes>
			<Route path="/" element={<Layout />}>
				<Route index element={<Home />} />
				<Route path="users" element={<Users />} />
				<Route path="users/:id" element={<User />}/>
			</Route>
			<Route path="/login" element={<Login />} />
		</Routes>
	);
}

export default App;
