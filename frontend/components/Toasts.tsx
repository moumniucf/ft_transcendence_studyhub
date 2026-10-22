import { toast } from 'sonner';
import { MdCancel } from "react-icons/md";
import { RiErrorWarningFill } from "react-icons/ri";



export function SuccessToaster(message: string, duration: number = 2000) {
	toast.success(message, {
		classNames: {
			toast: "!border-green-500 !bg-green-200"
		},
		duration
	});
}

export function ErrorToaster(message: string, duration: number = 2000) {
	toast.error(message, {
		classNames: {
			toast: "!border-red-500 !bg-red-200"
		},
		duration,
		icon: <MdCancel fontSize={20}/>
	});
}

export function WarningToaster(message: string, duration: number = 2000) {
	toast.warning(message, {
		classNames: {
			toast: "!border-amber-500 !bg-[#FFF1B8]"
		},
		duration,
		icon: <RiErrorWarningFill fontSize={20}/>
	});
}

export function InfoToaster(message: string, duration: number = 2000) {
	toast.info(message, {
		classNames: {
			toast: "!border-[#0066ff] !bg-[#B8D4FF]"
		},
		duration,
	});
}