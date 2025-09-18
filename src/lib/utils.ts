/**
 * @description 格式化日期。
 * @param {Date | number} date - 日期。
 * @returns {string}
 */
export const formatDate = (date: Date | number) => {
	return new Intl.DateTimeFormat("en-US", { dateStyle: "medium" }).format(date);
};

/**
 * @description 格式化金额。
 * @param {number} amount - 金额。
 * @param {string} currency - 货币。
 * @returns {string}
 */
export const formatMoney = (amount: number, currency: string) =>
	new Intl.NumberFormat("en-US", {
		style: "currency",
		currency,
	}).format(amount);

/**
 * @description 格式化金额范围。
 * @param {{start?: {amount: number, currency: string} | null, stop?: {amount: number, currency: string} | null} | null} range - 金额范围。
 * @returns {string | undefined}
 */
export const formatMoneyRange = (
	range: {
		start?: { amount: number; currency: string } | null;
		stop?: { amount: number; currency: string } | null;
	} | null,
) => {
	const { start, stop } = range || {};
	const startMoney = start && formatMoney(start.amount, start.currency);
	const stopMoney = stop && formatMoney(stop.amount, stop.currency);

	if (startMoney === stopMoney) {
		return startMoney;
	}

	return `${startMoney} - ${stopMoney}`;
};

/**
 * @description 获取变体的链接。
 * @param {{productSlug: string, variantId?: string}} props - Props。
 * @returns {string}
 */
export function getHrefForVariant({
	productSlug,
	variantId,
}: {
	productSlug: string;
	variantId?: string;
}): string {
	const pathname = `/products/${encodeURIComponent(productSlug)}`;

	if (!variantId) {
		return pathname;
	}

	const query = new URLSearchParams({ variant: variantId });
	return `${pathname}?${query.toString()}`;
}
