import { ProductElement } from "./ProductElement";
import { type ProductListItemFragment } from "@/gql/graphql";

/**
 * @description 产品列表组件。
 * @param {{products: readonly ProductListItemFragment[]}} props - 组件的 props。
 * @returns {JSX.Element}
 */
export const ProductList = ({ products }: { products: readonly ProductListItemFragment[] }) => {
	return (
		<ul
			role="list"
			data-testid="ProductList"
			className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
		>
			{products.map((product, index) => (
				<ProductElement
					key={product.id}
					product={product}
					priority={index < 2}
					loading={index < 3 ? "eager" : "lazy"}
				/>
			))}
		</ul>
	);
};
