import { redirect } from "next/navigation";

/**
 * @description 空页面组件。
 *
 *              此组件在用户访问根 URL 时将用户重定向到默认渠道。
 * @returns {void}
 */
export default function EmptyPage() {
	redirect("/default-channel");
}
