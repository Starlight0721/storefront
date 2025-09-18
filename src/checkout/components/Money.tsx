import { type Money as MoneyType, getFormattedMoney } from "@/checkout/lib/utils/money";

import { type AriaLabel, type Classes } from "@/checkout/lib/globalTypes";

export interface MoneyProps<TMoney extends MoneyType = MoneyType> extends Classes, AriaLabel {
	money?: TMoney;
	negative?: boolean;
}

/**
 * @description 金额组件。
 *
 *              此组件用于显示格式化的金额。
 * @param {MoneyProps<TMoney>} props - 组件的 props。
 * @param {TMoney} props.money - 要显示的金额对象。
 * @param {string} props.className - 自定义 CSS 类。
 * @param {string} props.ariaLabel - aria-label。
 * @param {boolean} props.negative - 是否显示为负数。
 * @returns {JSX.Element | null}
 */
export const Money = <TMoney extends MoneyType>({
	money,
	className,
	ariaLabel,
	negative,
	...textProps
}: MoneyProps<TMoney>) => {
	const formattedMoney = getFormattedMoney(money, negative);

	if (!money) {
		return null;
	}

	return (
		<p {...textProps} aria-label={ariaLabel} className={className}>
			{formattedMoney}
		</p>
	);
};
