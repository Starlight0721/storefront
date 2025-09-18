import { cookies } from "next/headers";
import { CheckoutCreateDocument, CheckoutFindDocument } from "@/gql/graphql";
import { executeGraphQL } from "@/lib/graphql";

/**
 * @description 从 cookie 中获取结帐 ID。
 * @param {string} channel - 渠道。
 * @returns {Promise<string>}
 */
export async function getIdFromCookies(channel: string) {
	const cookieName = `checkoutId-${channel}`;
	const checkoutId = (await cookies()).get(cookieName)?.value || "";
	return checkoutId;
}

/**
 * @description 将结帐 ID 保存到 cookie。
 * @param {string} channel - 渠道。
 * @param {string} checkoutId - 结帐 ID。
 * @returns {Promise<void>}
 */
export async function saveIdToCookie(channel: string, checkoutId: string) {
	const shouldUseHttps =
		process.env.NEXT_PUBLIC_STOREFRONT_URL?.startsWith("https") || !!process.env.NEXT_PUBLIC_VERCEL_URL;
	const cookieName = `checkoutId-${channel}`;
	(await cookies()).set(cookieName, checkoutId, {
		sameSite: "lax",
		secure: shouldUseHttps,
	});
}

/**
 * @description 查找结帐。
 * @param {string} checkoutId - 结帐 ID。
 * @returns {Promise<CheckoutFindQuery["checkout"] | undefined>}
 */
export async function find(checkoutId: string) {
	try {
		const { checkout } = checkoutId
			? await executeGraphQL(CheckoutFindDocument, {
					variables: {
						id: checkoutId,
					},
					cache: "no-cache",
				})
			: { checkout: null };

		return checkout;
	} catch {
		// we ignore invalid ID or checkout not found
	}
}

/**
 * @description 查找或创建结帐。
 * @param {{checkoutId?: string, channel: string}} props - Props。
 * @returns {Promise<CheckoutCreateMutation["checkoutCreate"]["checkout"] | CheckoutFindQuery["checkout"]>}
 */
export async function findOrCreate({ channel, checkoutId }: { checkoutId?: string; channel: string }) {
	if (!checkoutId) {
		return (await create({ channel })).checkoutCreate?.checkout;
	}
	const checkout = await find(checkoutId);
	return checkout || (await create({ channel })).checkoutCreate?.checkout;
}

/**
 * @description 创建结帐。
 * @param {{channel: string}} props - Props。
 * @returns {Promise<CheckoutCreateMutation>}
 */
export const create = ({ channel }: { channel: string }) =>
	executeGraphQL(CheckoutCreateDocument, { cache: "no-cache", variables: { channel } });
