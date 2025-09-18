"use client";

import { useEffect } from "react";

/**
 * @description 'use client' 标志这是一个客户端组件。
 *
 *              默认的错误处理组件。
 *              当应用程序中发生未捕获的错误时，将显示此组件。
 * @param {Error} error - 发生的错误。
 * @param {() => void} reset - 用于重置错误边界并重试渲染的函数。
 * @returns {JSX.Element}
 */
export default function Error({ error, reset }: { error: Error; reset: () => void }) {
	useEffect(() => {
		console.error(error);
	}, [error]);

	return (
		<div className="bg-white">
			<div className="mx-auto max-w-7xl px-6 py-12">
				<h1 className="text-2xl font-bold leading-10 tracking-tight text-neutral-800">
					出错了
				</h1>
				<p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600">
					<code>{error.message}</code>
				</p>
				<button
					className="mt-8 h-10 rounded-md bg-red-500 px-6 font-semibold text-white"
					onClick={() => reset()}
				>
					再试一次
				</button>
			</div>
		</div>
	);
}
