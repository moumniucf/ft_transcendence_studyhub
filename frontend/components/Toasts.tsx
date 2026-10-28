import { toast } from 'sonner';
import { MdCancel } from "react-icons/md";
import Button from './button';

export function SuccessToaster(message: string) {
	toast.success(message, {
		toasterId: "toastNormal",
	});
}

export function ErrorToaster(message: string) {
	toast.error(message, {
		toasterId: "toastNormal",
		icon: <MdCancel fontSize={20} />
	});
}

export function WarningToaster(message: string) {
	toast.warning(message, {
		toasterId: "toastNormal",
	});
}

export function InfoToaster(message: string) {
	toast.info(message, {
		toasterId: "toastNormal",
	});
}

export function ConfirmToaster(message: string = "Are you sure?", onConfirm: () => void) {
	const id = toast(message, {
		classNames: {
			toast: "!border-(--specific-color) !bg-[#E3F2FD] !block",
			title: "!font-semibold !mb-15",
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
				className='absolute right-4 bottom-4 px-5 self-end cursor-pointer hover:scale-95 border-(--specific-color)'
			>
				confirm
			</Button>
		),
		cancel: (
			<Button
				onClick={() => {
					toast.dismiss(id)
				}}
				bgColor='bg-(--light-mode)'
				textColor='text-gray-700'
				className='absolute right-30 bottom-4 px-5 self-end cursor-pointer hover:scale-95 border-gray-700'
			>
				cancel
			</Button>
		),
	});
}