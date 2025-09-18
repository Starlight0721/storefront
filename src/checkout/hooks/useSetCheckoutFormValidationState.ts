import { useCallback } from "react";
import { type FormDataBase, hasErrors, type UseFormReturn } from "@/checkout/hooks/useForm";
import {
	type CheckoutFormScope,
	useCheckoutValidationActions,
} from "@/checkout/state/checkoutValidationStateStore";

/**
 * @description 设置结帐表单验证状态的 Hook。
 * @param {CheckoutFormScope} scope - 表单的范围。
 * @returns {{setCheckoutFormValidationState: <TData extends FormDataBase>({ validateForm, setTouched, values }: Pick<UseFormReturn<TData>, "validateForm" | "setTouched" | "values">) => Promise<void>}}
 */
export const useSetCheckoutFormValidationState = (scope: CheckoutFormScope) => {
	const { setValidationState } = useCheckoutValidationActions();

	const setCheckoutFormValidationState = useCallback(
		async <TData extends FormDataBase>({
			validateForm,
			setTouched,
			values,
		}: Pick<UseFormReturn<TData>, "validateForm" | "setTouched" | "values">) => {
			const formErrors = validateForm(values);

			if (!hasErrors(formErrors)) {
				setValidationState(scope, "valid");
				return;
			}

			await setTouched(Object.keys(formErrors).reduce((result, key) => ({ ...result, [key]: true }), {}));

			setValidationState(scope, "invalid");
		},
		[scope, setValidationState],
	);

	return {
		setCheckoutFormValidationState,
	};
};
