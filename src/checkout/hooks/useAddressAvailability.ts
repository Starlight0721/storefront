import { useCallback } from "react";
import { type CountryCode } from "@/checkout/graphql";
import { useAvailableShippingCountries } from "@/checkout/hooks/useAvailableShippingCountries";

/**
 * @description 检查地址是否可用的 Hook。
 * @param {boolean} skipCheck - 是否跳过检查。
 * @returns {{isAvailable: (({ country }: { country: { code: string } }) => boolean), availableShippingCountries: CountryCode[]}}
 */
export const useAddressAvailability = (skipCheck = false) => {
	const { availableShippingCountries } = useAvailableShippingCountries();

	const isAvailable = useCallback(
		({ country }: { country: { code: string } }) => {
			if (skipCheck) {
				return true;
			}

			return availableShippingCountries.includes(country?.code as CountryCode);
		},
		[skipCheck, availableShippingCountries],
	);

	return { isAvailable, availableShippingCountries };
};
