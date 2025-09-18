import clsx from "clsx";
import { type PropsWithChildren } from "react";
import { type Classes } from "../lib/globalTypes";

interface SelectBoxGroupProps extends Classes {
	label: string;
}

/**
 * @description 选择框组组件。
 *
 *              此组件用于将多个选择框组合在一起。
 * @param {PropsWithChildren<SelectBoxGroupProps>} props - 组件的 props。
 * @param {string} props.label - 选择框组的标签。
 * @param {ReactNode} props.children - 要包含在组中的子组件。
 * @param {string} props.className - 自定义 CSS 类。
 * @returns {JSX.Element}
 */
export const SelectBoxGroup: React.FC<PropsWithChildren<SelectBoxGroupProps>> = ({
	label,
	children,
	className,
}) => {
	return (
		<div role="radiogroup" aria-label={label} className={clsx(className, "grid gap-x-2 md:grid-cols-2")}>
			{children}
		</div>
	);
};
