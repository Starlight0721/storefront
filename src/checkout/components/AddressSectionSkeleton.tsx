import React from "react";
import { AddressSkeleton } from "./AddressSkeleton";
import { Skeleton } from "@/checkout/components";

/**
 * @description 地址区域骨架屏组件。
 *
 *              此组件用于在地址信息加载时显示一个骨架屏。
 * @returns {JSX.Element}
 */
export const AddressSectionSkeleton = () => (
	<div className="py-6">
		<Skeleton variant="title" className="w-1/3" />
		<AddressSkeleton />
		<Skeleton className="mt-4 w-3/4" />
	</div>
);
