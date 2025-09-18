import { useUserQuery } from "@/checkout/graphql";

/**
 * @description 获取用户信息的 Hook。
 * @returns {{user: UserFragment | undefined, loading: boolean, authenticated: boolean}}
 */
export const useUser = () => {
	const [{ data, fetching: loading, stale }] = useUserQuery();

	const user = data?.user;

	const authenticated = !!user?.id;

	return { user, loading: loading || stale, authenticated };
};
