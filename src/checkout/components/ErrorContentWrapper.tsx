import { type ReactNode } from "react";

type Props = {
	children: ReactNode;
};

/**
 * @description 错误内容包装器组件。
 *
 *              此组件用于包装错误内容，并为其提供一致的样式。
 * @param {Props} props - 组件的 props。
 * @param {ReactNode} props.children - 要包装的内容。
 * @returns {JSX.Element}
 */
export const ErrorContentWrapper = ({ children }: Props) => {
	return (
		<div className="mx-auto flex max-w-screen-sm flex-col items-center gap-y-4 bg-neutral-50 px-8 py-16 text-center">
			{children}
		</div>
	);
};
