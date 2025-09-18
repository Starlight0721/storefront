import { createSaleorAuthClient } from "@saleor/auth-sdk";
import { getNextServerCookiesStorageAsync } from "@saleor/auth-sdk/next/server";
import { invariant } from "ts-invariant";

/**
 * @constant ProductsPerPage
 * @description 每页显示的产品数量。
 * @type {number}
 */
export const ProductsPerPage = 12;

const saleorApiUrl = process.env.NEXT_PUBLIC_SALEOR_API_URL;
invariant(saleorApiUrl, "Missing NEXT_PUBLIC_SALEOR_API_URL env variable");

/**
 * @description 获取服务器端 Saleor 认证客户端。
 *
 *              此函数异步获取用于服务器端操作的 Saleor 认证客户端。
 *              它使用 `next/server` 的 cookie 存储来管理认证令牌。
 * @returns {Promise<SaleorAuthClient>} 返回一个配置好的 Saleor 认证客户端实例。
 */
export const getServerAuthClient = async () => {
	const nextServerCookiesStorage = await getNextServerCookiesStorageAsync();
	return createSaleorAuthClient({
		saleorApiUrl,
		refreshTokenStorage: nextServerCookiesStorage,
		accessTokenStorage: nextServerCookiesStorage,
	});
};
