import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCreateUserMutation } from "@/services/api";
import { useForm } from "react-hook-form";

export function CreateForm() {
    const { register, handleSubmit } = useForm();

    const [createUser, { isLoading }] = useCreateUserMutation();

    const onSubmit =async (data: any) => {
        const res = await createUser(data);

        console.log(res)
    };;

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button className="bg-indigo-500 text-white hover:bg-indigo-700" variant="secondary">
                    Create New User
                </Button>
            </DialogTrigger>

            <DialogContent className="sm:max-w-[425px]">
                <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
                    <DialogHeader>
                        <DialogTitle>Edit profile</DialogTitle>
                        <DialogDescription>
                            Make changes to your profile here. Click save when you're done.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="grid gap-3">
                        <Label htmlFor="name-1">Name</Label>
                        <Input id="name-1" defaultValue="Pedro Duarte" {...register("name")} />
                    </div>

                    <div className="grid gap-3">
                        <Label htmlFor="username-1">Username</Label>
                        <Input id="username-1" defaultValue="@peduarte" {...register("username")} />
                    </div>

                    <DialogFooter className="mt-4">
                        <DialogClose asChild>
                            <Button variant="outline" type="button">Cancel</Button>
                        </DialogClose>
                        <Button type="submit" disabled={isLoading}>{isLoading ? "Creating..." : "Create User"}</Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
