import { useEffect } from "react";
import { useCookies } from "react-cookie";
import { Outlet, useNavigate } from "react-router";

const Layout = () => {
	const navigate = useNavigate();
	const [coockieStore] = useCookies(["token"]);

	useEffect(() => {
		if (!coockieStore?.token) {
			navigate("/login");
			return;
		}
	}, []);

	return (
		<>
			<header>header</header>
			<main>
				<Outlet />
			</main>
			<footer>footer</footer>
		</>
	);
};

export default Layout;
