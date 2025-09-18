import NextImage, { type ImageProps } from "next/image";

/**
 * @description 产品图片包装器组件。
 * @param {ImageProps} props - 图片的 props。
 * @returns {JSX.Element}
 */
export const ProductImageWrapper = (props: ImageProps) => {
	return (
		<div className="aspect-square overflow-hidden bg-neutral-50">
			<NextImage {...props} className="h-full w-full object-contain object-center p-2" />
		</div>
	);
};
