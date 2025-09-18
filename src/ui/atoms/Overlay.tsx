"use client";

/**
 * @description 'use client' 标志这是一个客户端组件。
 *
 *              一个覆盖层组件。
 * @returns {JSX.Element}
 */
export const Overlay = () => {
	return <div className="fixed inset-0 bg-neutral-500 bg-opacity-75 transition-opacity"></div>;
};
