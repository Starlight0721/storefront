import { type ButtonHTMLAttributes, type ReactNode } from "react";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
	icon: ReactNode;
	ariaLabel?: string;
}

/**
 * @description 图标按钮组件。
 *
 *              此组件用于渲染一个只包含图标的按钮。
 * @param {IconButtonProps} props - 组件的 props。
 * @param {ReactNode} props.icon - 要显示的图标。
 * @param {string} props.ariaLabel - 按钮的 aria-label。
 * @returns {JSX.Element}
 */
export const IconButton = ({ icon, ariaLabel, ...rest }: IconButtonProps) => {
	return (
		<button
			aria-label={ariaLabel}
			type="button"
			className="block w-full appearance-none rounded-md transition-colors focus:outline-none focus:ring focus:ring-neutral-200 focus:ring-opacity-50 active:shadow-sm active:outline-none active:ring active:ring-neutral-200 active:ring-opacity-75"
			{...rest}
		>
			{icon}
		</button>
	);
};
