"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { type ComponentProps } from "react";

/**
 * @description 'use client' 标志这是一个客户端组件。
 *
 *              一个带有渠道信息的链接组件。
 * @param {Omit<ComponentProps<typeof Link>, "href"> & { href: string }} props - 组件的 props。
 * @returns {JSX.Element}
 */
export const LinkWithChannel = ({
	href,
	...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) => {
	const { channel } = useParams<{ channel?: string }>();

	if (!href.startsWith("/")) {
		return <Link {...props} href={href} />;
	}

	const encodedChannel = encodeURIComponent(channel ?? "");
	const hrefWithChannel = `/${encodedChannel}${href}`;
	return <Link {...props} href={hrefWithChannel} />;
};
