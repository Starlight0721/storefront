import { draftMode } from "next/headers";
import Link from "next/link";

/**
 * @description 草稿模式通知组件。
 * @returns {Promise<JSX.Element | null>}
 */
export const DraftModeNotification = async () => {
	if (!(await draftMode()).isEnabled) {
		return null;
	}

	return (
		<div className="fixed bottom-0 right-0 z-50 bg-red-100 px-8 py-2 text-red-700">
			您正处于草稿模式。请求未被缓存。{" "}
			<Link className="underline" href="/api/draft/disable">
				禁用。
			</Link>
		</div>
	);
};
