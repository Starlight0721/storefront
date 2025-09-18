import { XIcon } from "lucide-react";

type Props = {
	isAvailable: boolean;
};

const pClasses = "ml-1 text-sm font-semibold text-neutral-500";

/**
 * @description 可用性消息组件。
 * @param {Props} props - 组件的 props。
 * @returns {JSX.Element}
 */
export const AvailabilityMessage = ({ isAvailable }: Props) => {
	if (!isAvailable) {
		return (
			<div className="mt-6 flex items-center">
				<XIcon className="h-5 w-5 flex-shrink-0 text-neutral-50" aria-hidden="true" />
				<p className={pClasses}>缺货</p>
			</div>
		);
	}
	return <></>;
};
