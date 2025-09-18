import { type ReactNode } from "react";
import { executeGraphQL } from "@/lib/graphql";
import { ChannelsListDocument } from "@/gql/graphql";

/**
 * @description 生成静态参数。
 *
 *              此函数用于为动态路由生成静态参数。
 *              它会获取所有活动的渠道，并为每个渠道生成一个参数对象。
 * @returns {Promise<{ channel: string }[]>}
 */
export const generateStaticParams = async () => {
	// `channels` 查询是受保护的
	// 你可以在此处硬编码渠道或使用应用令牌来获取渠道列表

	if (process.env.SALEOR_APP_TOKEN) {
		const channels = await executeGraphQL(ChannelsListDocument, {
			withAuth: false, // 禁用此调用的基于 cookie 的认证
			headers: {
				// 并改用应用令牌
				Authorization: `Bearer ${process.env.SALEOR_APP_TOKEN}`,
			},
		});
		return (
			channels.channels
				?.filter((channel) => channel.isActive)
				.map((channel) => ({ channel: channel.slug })) ?? []
		);
	} else {
		return [{ channel: "default-channel" }];
	}
};

/**
 * @description 渠道布局组件。
 *
 *              这是渠道页面的布局组件。
 * @param {{ children: ReactNode }} props - 组件的 props。
 * @param {ReactNode} props.children - 要在布局中渲染的子组件。
 * @returns {ReactNode}
 */
export default function ChannelLayout({ children }: { children: ReactNode }) {
	return children;
}
