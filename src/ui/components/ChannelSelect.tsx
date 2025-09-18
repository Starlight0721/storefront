"use client";

import { useParams, useRouter } from "next/navigation";

/**
 * @description 'use client' 标志这是一个客户端组件。
 *
 *              一个渠道选择组件。
 * @param {{channels: {id: string, name: string, slug: string, currencyCode: string}[]}} props - 组件的 props。
 * @returns {JSX.Element}
 */
export const ChannelSelect = ({
	channels,
}: {
	channels: { id: string; name: string; slug: string; currencyCode: string }[];
}) => {
	const router = useRouter();
	const params = useParams<{ channel: string }>();

	return (
		<select
			className="h-10 w-fit rounded-md border border-neutral-300 bg-transparent bg-white px-4 py-2 pr-10 text-sm  placeholder:text-neutral-500 focus:border-black focus:ring-black"
			onChange={(e) => {
				const newChannel = e.currentTarget.value;
				return router.push(`/${newChannel}`);
			}}
			value={params.channel}
		>
			{channels.map((channel) => (
				<option key={channel.id} value={channel.slug}>
					{channel.currencyCode}
				</option>
			))}
		</select>
	);
};
