import { useRef, useLayoutEffect, useCallback } from "react";

// https://github.com/reactjs/rfcs/blob/useevent/text/0000-useevent.md
/**
 * @description 创建一个事件处理函数的 Hook，该函数在每次渲染时都会更新，但其引用保持不变。
 * @param {(...args: Args) => R} handler - 事件处理函数。
 * @returns {(...args: Args) => R}
 */
export const useEvent = <Args extends unknown[], R>(handler: (...args: Args) => R) => {
	const handlerRef = useRef<null | ((...args: Args) => R)>(null);

	useLayoutEffect(() => {
		handlerRef.current = handler;
	});

	return useCallback((...args: Args) => {
		return handlerRef.current?.(...args) as R;
	}, []);
};
