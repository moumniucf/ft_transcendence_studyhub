import { toast } from 'sonner';
import { MdCancel } from "react-icons/md";
import Button from './button';

export function SuccessToaster(message: string, duration: number = 2000) {
	toast.success(message, {
		classNames: {
			toast: "!border-green-500 !bg-green-200",
			title: "!font-semibold"
		},
		duration,
		toasterId: "toastNormal",
	});
}

export function ErrorToaster(message: string, duration: number = 2000) {
	toast.error(message, {
		classNames: {
			toast: "!border-red-500 !bg-red-200",
			title: "!font-semibold"
		},
		duration,
		toasterId: "toastNormal",
		icon: <MdCancel fontSize={20} />
	});
}

export function WarningToaster(message: string, duration: number = 2000) {
	toast.warning(message, {
		classNames: {
			toast: "!border-amber-500 !bg-[#FFF1B8]",
			title: "!font-semibold"
		},
		duration,
		toasterId: "toastNormal",
	});
}

export function InfoToaster(message: string, duration: number = 2000) {
	toast.info(message, {
		classNames: {
			toast: "!border-[#0066ff] !bg-[#B8D4FF]",
			title: "!font-semibold"
		},
		duration,
		toasterId: "toastNormal",
	});
}

export function Confirm(message: string = "Are you user?") {
	toast(message, {
		classNames: {
			toast: "!border-gray-700 !bg-gray-200",
			title: "!font-semibold"
		},
		toasterId: "toastConfirm",
		duration: Infinity,
		action: <Button bgColor='bg-(--specific-color)' textColor='text-white' className='cursor-pointer hover:scale-95 border-(--specific-color)'>confirm</Button>,
		cancel: <Button bgColor='bg-white' textColor='text-black' className='cursor-pointer hover:scale-95'>cancel</Button>
	});
}