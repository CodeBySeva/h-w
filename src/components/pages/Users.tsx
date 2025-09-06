import {
	Table,
	TableBody,
	TableCaption,
	TableCell,
	TableFooter,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import { useGetUsersQuery } from "@/services/api";
import { LoaderIcon } from "lucide-react";
import React from "react";
import { Link } from "react-router";
import { CreateForm } from "../custom/CreateForm";

const Users: React.FC = () => {
	const { data, isError, isLoading } = useGetUsersQuery();

	if (isError) {
		return "Pshol von";
	}

	return (
		<div>
			<Link to="/">Home</Link>
			<CreateForm />
			<Table>
				<TableCaption>A list of your recent invoices.</TableCaption>
				<TableHeader>
					<TableRow>
						<TableHead className="w-[100px]">Invoice</TableHead>
						<TableHead>Status</TableHead>
						<TableHead>Method</TableHead>
						<TableHead className="text-right">Amount</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{isLoading ? (
						<TableRow>
							<TableCell colSpan={4}>
								<LoaderIcon />
							</TableCell>
						</TableRow>
					) : (
						data?.map((user) => (
							<TableRow key={user.id}>
								<TableCell className="font-medium">
									<Link to={`/users/${user.id}`}>
										{user.name}
									</Link>
								</TableCell>
								<TableCell>{user.email}</TableCell>
								<TableCell>{user.phone}</TableCell>
								<TableCell className="text-right">
									{user.website}
								</TableCell>
							</TableRow>
						))
					)}
				</TableBody>
				<TableFooter>
					<TableRow>
						<TableCell colSpan={3}>Total</TableCell>
						<TableCell className="text-right">$2,500.00</TableCell>
					</TableRow>
				</TableFooter>
			</Table>
		</div>
	);
};

export default Users;
