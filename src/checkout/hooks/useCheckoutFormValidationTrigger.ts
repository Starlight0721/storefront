import { useCallback, useEffect } from "react";
import { type FormDataBase, type UseFormReturn } from "@/checkout/hooks/useForm";
import { useSetCheckoutFormValidationState } from "@/checkout/hooks/useSetCheckoutFormValidationState";
import {
	type CheckoutFormScope,
	useCheckoutValidationActions,
	useCheckoutValidationState,
} from "@/checkout/state/checkoutValidationStateStore";

interface UseCheckoutFormValidationTriggerProps<TData extends FormDataBase> {
	scope: CheckoutFormScope;
	form: UseFormReturn<TData>;
	skip?: boolean;
}

// tells forms to validate once the pay button is clicked
/**
 * @description 触发结帐表单验证的 Hook。
 * @param {UseCheckoutFormValidationTriggerProps<TData>} props - Hook 的 props。
 */
export const useCheckoutFormValidationTrigger = <TData extends FormDataBase>({
	scope,
	form,
	skip = false,
}: UseCheckoutFormValidationTriggerProps<TData>) => {
	const { validationState } = useCheckoutValidationState();
	const { setCheckoutFormValidationState } = useSetCheckoutFormValidationState(scope);
	const { setValidationState } = useCheckoutValidationActions();

	const validating = validationState[scope] === "validating";

	const handleGlobalValidationTrigger = useCallback(async () => {
		if (validating) {
			if (skip) {
				// we don't validate this form, so just set valid
				setValidationState(scope, "valid");
				return;
			}

			void setCheckoutFormValidationState(form);
		}
	}, [form, scope, setCheckoutFormValidationState, setValidationState, skip, validating]);

	useEffect(() => {
		void handleGlobalValidationTrigger();
	}, [handleGlobalValidationTrigger]);
};
