"use client";

import { useParams, usePathname } from "next/navigation";

/**
 * @description 'use client' 标志这是一个客户端组件。
 *
 *              获取当前选择的路径名，不包括渠道部分。
 * @returns {string} 返回处理后的路径名。
 */
function useSelectedPathname() {
	const pathname = usePathname();

	const { channel } = useParams<{ channel?: string }>();

	const selectedPathname = channel ? pathname.replace(`/${channel}`, "") : pathname;
	return selectedPathname;
}

export default useSelectedPathname;
