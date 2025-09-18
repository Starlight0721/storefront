import { useMemo } from "react";
import { type CountryCode, useChannelQuery } from "@/checkout/graphql";
import { useCheckout } from "@/checkout/hooks/useCheckout";

interface UseAvailableShippingCountries {
	availableShippingCountries: CountryCode[];
}

/**
 * @description 获取可用送货国家的 Hook。
 * @returns {UseAvailableShippingCountries}
 */
export const useAvailableShippingCountries = (): UseAvailableShippingCountries => {
	const { checkout } = useCheckout();
	const [{ data }] = useChannelQuery({
		variables: { slug: checkout.channel.slug },
		pause: !checkout?.channel.slug,
	});

	const availableShippingCountries: CountryCode[] = useMemo(
		() => (data?.channel?.countries?.map(({ code }) => code) as CountryCode[]) || [],
		[data?.channel?.countries],
	);

	return { availableShippingCountries };
};
