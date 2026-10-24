import { toast } from 'sonner';
import { MdCancel } from "react-icons/md";
import Button from './button';

export function SuccessToaster(message: string, duration: number = 2000) {
	toast.success(message, {
		classNames: {
			toast: "!border-[#22BB33] !bg-[#22BB33]",
			title: "!font-semibold !text-white",
			icon: "!text-white"
		},
		duration,
		toasterId: "toastNormal",
	});
}

export function ErrorToaster(message: string, duration: number = 2000) {
	toast.error(message, {
		classNames: {
			toast: "!border-[#bb2124] !bg-[#bb2124]",
			title: "!font-semibold !text-white",
			icon: "!text-white"
		},
		duration,
		toasterId: "toastNormal",
		icon: <MdCancel fontSize={20} />
	});
}

export function WarningToaster(message: string, duration: number = 2000) {
	toast.warning(message, {
		classNames: {
			toast: "!border-[#FFCC00] !bg-[#FFCC00]",
			title: "!font-semibold ",
			icon: ""
		},
		duration,
		toasterId: "toastNormal",
	});
}

export function InfoToaster(message: string, duration: number = 2000) {
	toast.info(message, {
		classNames: {
			toast: "!border-[#5bc0de] !bg-[#5bc0de]",
			title: "!font-semibold"
		},
		duration,
		toasterId: "toastNormal",
	});
}

export function ConfirmToaster(message: string = "Are you sure?", onConfirm: () => void) {
	const id = toast(message, {
		classNames: {
			toast: "!border-(--specific-color) !bg-[#E3F2FD] !gap-5 !flex !flex-col",
			title: "!font-semibold !text-center",
			closeButton: "!bg-(--specific-color) !text-white !border-(--specific-color) hover:!text-(--specific-color) hover:!bg-white"
		},
		toasterId: "toastConfirm",
		duration: Infinity,
		action: (
			<Button
				onClick={() => {
					onConfirm();
					toast.dismiss(id)
				}}
				bgColor='bg-(--specific-color)'
				textColor='text-white'
				className='px-5 self-end cursor-pointer hover:scale-95 border-(--specific-color)'
			>
				confirm
			</Button>
		),
		closeButton: true,
	});
}