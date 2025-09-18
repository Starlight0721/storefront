import { type MetadataRoute } from "next";

/**
 * @description 生成 robots.txt 文件。
 *
 *              此函数返回一个对象，该对象定义了网络爬虫的规则。
 * @returns {MetadataRoute.Robots}
 */
export default function robots(): MetadataRoute.Robots {
	return {
		rules: {
			userAgent: "*",
			allow: "/",
		},
	};
}
