import { Inter } from "next/font/google";
import "./globals.css";
import { Suspense, type ReactNode } from "react";
import { type Metadata } from "next";
import { DraftModeNotification } from "@/ui/components/DraftModeNotification";

const inter = Inter({ subsets: ["latin"] });

/**
 * @constant metadata
 * @description 应用程序的元数据。
 * @type {Metadata}
 */
export const metadata: Metadata = {
	title: "Saleor Storefront 示例",
	description: "使用 Saleor 构建高性能电子商务体验的入门套件。",
	metadataBase: process.env.NEXT_PUBLIC_STOREFRONT_URL
		? new URL(process.env.NEXT_PUBLIC_STOREFRONT_URL)
		: undefined,
};

/**
 * @description 根布局组件。
 *
 *              这是应用程序的根布局，它包装了所有页面。
 * @param {{ children: ReactNode }} props - 组件的 props。
 * @param {ReactNode} props.children - 要在布局中渲染的子组件。
 * @returns {JSX.Element}
 */
export default function RootLayout(props: { children: ReactNode }) {
	const { children } = props;

	return (
		<html lang="en" className="min-h-dvh">
			<body className={`${inter.className} min-h-dvh`}>
				{children}
				<Suspense>
					<DraftModeNotification />
				</Suspense>
			</body>
		</html>
	);
}
