"use server";

import { getServerAuthClient } from "@/app/config";

/**
 * @description 'use server' 标志这是一个服务器端操作。
 *
 *              注销当前已登录的用户。
 *              它通过获取服务器认证客户端并调用其 `signOut` 方法来实现。
 * @returns {Promise<void>}
 */
export async function logout() {
	"use server";
	(await getServerAuthClient()).signOut();
}
