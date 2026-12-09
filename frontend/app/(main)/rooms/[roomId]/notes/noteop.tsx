import {
    Popover,
    PopoverContent,
    PopoverDescription,
    PopoverHeader,
    PopoverTitle,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from '../../../../../@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/@/components/ui/dialog';
import { Input } from "@/@/components/ui/input";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Pencil } from "lucide-react"
import { MdDelete } from "react-icons/md";
import { CiShare1 } from "react-icons/ci";
import { Editor } from "@/components/dynamic-editor";
import { PartialBlock } from "@blocknote/core";
import { API } from "@/lib/getAPI";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { ErrorToaster, InfoToaster, SuccessToaster } from "@/components/Toasts";



function DeleteNote({ roomId, noteId }: { roomId: string, noteId: string }) {
    const [open, setOpen] = useState(false);
    const [IsLoading, setIsLoading] = useState(false);
    const router = useRouter();

    async function deletenote() {
        let response;
        try {
            // response = await API<any>(`notes/${roomId}/community/${noteId}`, "DELETE");
            response = await API<any>(`notes/${roomId}/community/c10010b1-8f2c-48e4-bf6d-c3cb6de7a3ce`, "DELETE");
            if (!response.ok) {
                ErrorToaster("Oops! Something went wrong");
                setOpen(false);
                return;
            }
            InfoToaster("Note delete !");
            setOpen(false);
            router.refresh();
        }
        catch (error) {
            if (isRedirectError(error)) throw error;
            console.log(response?.status)
            console.log(error)
            ErrorToaster("Oops! Something went wrong");
            setOpen(false);
            return;
        }
        finally {
            // setIsLoading(false);
        }
        console.log(response)
    }
    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger render={<Button className="w-full cursor-pointer hover:bg-gray-100 text-red-500"> <MdDelete /> Delete </Button>} />
                <DialogContent className="ring-0! border border-gray-400" >
                    <DialogHeader>
                        <DialogTitle className="font-bold text-gray-800 flex justify-center" >Are you sure ?</DialogTitle>
                    </DialogHeader>
                    <DialogTrigger render={<Button onClick={deletenote} className="w-full rounded-lg border border-red-500  px-6 py-2 font-medium text-red-600 transition-all duration-200 hover:bg-red-500 hover:text-white hover:shadow-lg"> Delete Note </Button>} />
                </DialogContent>
            </Dialog>
        </>
    )
}


function UpdateNote() {
    const router = useRouter();
    const [noteName, setnoteName] = useState("");
    const [description, setDescription] = useState("");
    const [open, setOpen] = useState(false);
    const [IsLoading, setIsLoading] = useState(false);

    function resetStat(e: any) {
        e.preventDefault();
        const payload: any = {};
        if (noteName.trim()) payload.name = noteName.trim();
        if (description.trim()) payload.description = description.trim();
        if (IsLoading || Object.keys(payload).length === 0) return;
        setIsLoading(true)
        //     let response;
        //     try {
        //         response = await API<message>(`rooms/${room.id}/community/noteid`, "PATCH", payload)
        //     }
        //     catch (error) {
        //         if (isRedirectError(error)) throw error;
        //         ErrorToaster("Oops! Something went wrong");
        //         resetStat();
        //         setOpen(false);
        //         return;
        //     }
        //     finally {
        //         setIsLoading(false);
        //     }
        //     setnoteName("");
        //     setDescription("");
    }
    async function handleSubmit() {
        alert("hello");
    }
    return (
        <>
            <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger render={<Button className="w-full cursor-pointer hover:bg-gray-100 hover:text-indigo-700"> <Pencil /> Edite</Button>} />
                <DialogContent className="sm:max-w-3xl bg-white ring-0! border border-gray-300!">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <DialogHeader>
                            <DialogTitle className="font-bold text-gray-900">Update your note info</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-2">
                            <p className="font-semibold text-gray-900">Note name </p>
                            <Input maxLength={15} className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-(--specific-color)" value={noteName} onChange={(e) => setnoteName(e.target.value)} type="text" placeholder='Note name' />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900" >Description</p>
                            <Input maxLength={80} className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-(--specific-color)" value={description} onChange={e => setDescription(e.target.value)} type="text" placeholder='Description' />
                        </div>
                        <p className="font-semibold text-gray-900" >Content</p>
                        <div className="h-100 flex-1 bg-white border border-gray-200 rounded-md  overflow-y-auto">
                            <Editor initialContent={[
                                {
                                    type: "paragraph",
                                    content:
                                        "No notes added yet, try click on edit notes to add some",
                                },
                                { type: "paragraph", content: [] },
                            ]} editable={true} />
                        </div>
                        <div className="flex justify-center">
                            <Button className="w-60 bg-(--specific-color) hover:bg-(--hover-color) text-white" type="submit" disabled={IsLoading} >Update</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>
    )
}


function SharNote() {
    return (
        <>
            <Popover>
                <PopoverTrigger render={<Button className="w-full cursor-pointer hover:bg-gray-100 hover:text-blue-700"> <CiShare1 /> Share </Button>} />
                <PopoverContent className="w-50 ring-0! border border-gray-300! bg-white">
                    copy link
                </PopoverContent>
            </Popover>
        </>
    )
}

function CreatNote({ roomId }: { roomId: string }) {
    const router = useRouter();
    const [NoteName, setNoteName] = useState("");
    const [description, setDescription] = useState("");
    const [content, setContent] = useState<PartialBlock[]>([]);
    const [open, setOpen] = useState(false);
    const [IsLoading, setIsLoading] = useState(false);
    const hasContent = content.some((b) => Array.isArray(b.content) && b.content.length > 0);

    function resetStat() {
        setNoteName("");
        setDescription("");
        setContent([]);
    }
    async function handleSubmit(e: any) {
        e.preventDefault();
        setIsLoading(true);
        let response;
        try {
            response = await API<any>(`notes/${roomId}/community`, "POST", { title: NoteName.trim(), description: description.trim(), content: content });
            if (!response.ok) {
                ErrorToaster("Oops! Something went wrong");
                return;

            }
            SuccessToaster("Note created successfully");
            resetStat();
            setOpen(false);
            router.refresh();
        }
        catch (error) {
            if (isRedirectError(error)) throw error;
            ErrorToaster("Oops! Something went wrong");
            resetStat();
            setOpen(false);
            return;
        }
        finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            <Dialog open={open} onOpenChange={setOpen} >
                <DialogTrigger render={<Button className="h-10 shrink-0 rounded-lg bg-(--specific-color) hover:bg-(--hover-color) px-4 text-sm font-medium text-white sm:h-11 sm:px-6">+ New Note</Button>} />
                <DialogContent className="sm:max-w-3xl bg-white ring-0! border border-gray-300!">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <DialogHeader>
                            <DialogTitle className="font-bold text-gray-900">Create a note</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-2">
                            <p className="font-semibold text-gray-900">Note name <span className="text-red-500">*</span></p>
                            <Input minLength={3} maxLength={50} className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-(--specific-color)" value={NoteName} onChange={(e) => setNoteName(e.target.value)} type="text" placeholder='Note name' />
                        </div>
                        <div>
                            <p className="font-semibold text-gray-900" >Description <span className="text-red-500">*</span></p>
                            <Input minLength={3} maxLength={255} className="rounded-lg h-11 border-2 border-gray-300 placeholder:text-gray-400 focus-visible:ring-0 focus-visible:border-(--specific-color)" value={description} onChange={e => setDescription(e.target.value)} type="text" placeholder='Description' />
                        </div>
                        <p className="font-semibold text-gray-900" >Content <span className="text-red-500">*</span></p>
                        <div className="h-100 flex-1 bg-white border border-gray-200 rounded-md  overflow-y-auto">
                            <Editor initialContent={content.length > 0 ? content : [
                                {
                                    type: "paragraph",
                                },
                                { type: "paragraph", content: [] },
                            ]} editable={true} onChange={(blocks) => { setContent(blocks) }} />
                        </div>
                        <div className="flex justify-center">
                            <Button className="w-60 bg-(--specific-color) hover:bg-(--hover-color) text-white" disabled={IsLoading || NoteName.trim().length < 3 || !hasContent || description.trim().length < 0} type="submit">{IsLoading ? "Create Note..." : "Create Note"}</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </>)
}

export { DeleteNote, UpdateNote, SharNote, CreatNote }
