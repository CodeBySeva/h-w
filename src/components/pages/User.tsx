import {
    useDeleteUserMutation,
    useGetUserQuery,
    useUpdateUserMutation,
} from "@/services/api";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Button } from "../ui/button";
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogClose,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { useForm } from "react-hook-form";

const User: React.FC = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { data, isError, isLoading } = useGetUserQuery(id || "");
    const [deleteUser, { isLoading: isDeleting, isSuccess: isDeleteSuccess }] = useDeleteUserMutation();
    const [updateUser, { isLoading: isUpdating }] = useUpdateUserMutation();

    const [open, setOpen] = useState(false); 

    const { register, handleSubmit, reset } = useForm({
        defaultValues: {
            name: "",
            username: "",
        },
    });

    useEffect(() => {
        if (isDeleteSuccess) {
            navigate("/users");
        }
    }, [isDeleteSuccess, navigate]);

    useEffect(() => {
        if (data) {
            reset({
                name: data.name || "",
                username: data.username || "",
            });
        }
    }, [data, reset]);

    const onSubmit = (formData: any) => {
        if (!id) return;
        updateUser({ id, user: formData });
        setOpen(false); 
    };

    if (isLoading) return <div>Loading...</div>;
    if (isError) return <div>Error loading user data</div>;

    return (
        <div className="space-y-4">
            <h1 className="text-xl font-semibold">User Page: {id}</h1>
            <p>This is the user page content</p>

            <Button
                variant="destructive"
                onClick={() => deleteUser(id || "")}
                disabled={isDeleting}
            >
                {isDeleting ? "Deleting..." : "Delete user"}
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                    <Button className="bg-blue-500 text-white hover:bg-blue-600">
                        Update
                    </Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Update user</DialogTitle>
                    </DialogHeader>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <Label htmlFor="name">Name</Label>
                            <Input id="name" {...register("name")} />
                        </div>
                        <div>
                            <Label htmlFor="username">Username</Label>
                            <Input id="username" {...register("username")} />
                        </div>

                        <DialogFooter className="pt-4">
                            <DialogClose asChild>
                                <Button type="button" variant="outline">
                                    Close
                                </Button>
                            </DialogClose>
                            <Button type="submit" disabled={isUpdating}>
                                {isUpdating ? "Saving..." : "Save"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>

            <pre className="bg-gray-900 text-green-300 p-4 rounded-lg overflow-auto font-mono text-sm leading-relaxed">
                {JSON.stringify(data, null, 2)}
            </pre>
        </div>
    );
};

export default User;
