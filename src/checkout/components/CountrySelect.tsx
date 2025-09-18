import React from "react";
import { Select } from "@/checkout/components/Select";
import { type CountryCode } from "@/checkout/graphql";
import { countries as allCountries } from "@/checkout/lib/consts/countries";
import { getCountryName } from "@/checkout/lib/utils/locale";

interface CountrySelectProps {
	only?: CountryCode[];
}

/**
 * @description 国家选择组件。
 *
 *              此组件用于渲染一个国家选择下拉列表。
 * @param {CountrySelectProps} props - 组件的 props。
 * @param {CountryCode[]} props.only - 要显示的国家/地区代码数组。如果为空，则显示所有国家/地区。
 * @returns {JSX.Element}
 */
export const CountrySelect: React.FC<CountrySelectProps> = ({ only = [] }) => {
	const countriesToMap = only.length ? only : allCountries;

	const countryOptions = countriesToMap.map((countryCode) => ({
		value: countryCode,
		label: getCountryName(countryCode),
	}));

	return <Select name="countryCode" label="国家" options={countryOptions} autoComplete="countryCode" />;
};
