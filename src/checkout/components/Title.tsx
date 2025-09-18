import clsx from "clsx";
import React, { type PropsWithChildren } from "react";
import { type Classes } from "@/checkout/lib/globalTypes";

/**
 * @description 标题组件。
 *
 *              此组件用于渲染一个标题。
 * @param {PropsWithChildren<Classes>} props - 组件的 props。
 * @param {string} props.className - 自定义 CSS 类。
 * @param {ReactNode} props.children - 标题的内容。
 * @returns {JSX.Element}
 */
export const Title: React.FC<PropsWithChildren<Classes>> = ({ className, children }) => (
	<p className={clsx("mb-2 font-bold", className)}>{children}</p>
);
