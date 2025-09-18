import { debounce } from "lodash-es";
import { useCallback, useEffect } from "react";

/**
 * @description 防抖提交的 Hook。
 * @param {(...args: TArgs) => Promise<any> | void} onSubmit - 提交函数。
 * @returns {((...args: TArgs) => void) & {cancel: () => void, flush: () => void}}
 */
export const useDebouncedSubmit = <TArgs extends Array<any>>(
	onSubmit: (...args: TArgs) => Promise<any> | void,
) => {
	const debouncedSubmit = useCallback(
		debounce((...args: TArgs) => {
			void onSubmit(...args);
		}, 2000),
		[onSubmit],
	);

	useEffect(() => {
		return () => {
			debouncedSubmit.cancel();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return debouncedSubmit;
};
