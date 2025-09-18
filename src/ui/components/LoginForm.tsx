import { getServerAuthClient } from "@/app/config";

/**
 * @description 登录表单组件。
 * @returns {Promise<JSX.Element>}
 */
export async function LoginForm() {
	return (
		<div className="mx-auto mt-16 w-full max-w-lg">
			<form
				className="rounded border p-8 shadow-md"
				action={async (formData) => {
					"use server";

					const email = formData.get("email")?.toString();
					const password = formData.get("password")?.toString();

					if (!email || !password) {
						throw new Error("电子邮件和密码是必填项");
					}

					const { data } = await (
						await getServerAuthClient()
					).signIn({ email, password }, { cache: "no-store" });

					if (data.tokenCreate.errors.length > 0) {
						// setErrors(data.tokenCreate.errors.map((error) => error.message));
						// setFormValues(DefaultValues);
					}
				}}
			>
				<div className="mb-2">
					<label className="sr-only" htmlFor="email">
						电子邮件
					</label>
					<input
						type="email"
						name="email"
						placeholder="电子邮件"
						className="w-full rounded border bg-neutral-50 px-4 py-2"
					/>
				</div>
				<div className="mb-4">
					<label className="sr-only" htmlFor="password">
						密码
					</label>
					<input
						type="password"
						name="password"
						placeholder="密码"
						autoCapitalize="off"
						autoComplete="off"
						className="w-full rounded border bg-neutral-50 px-4 py-2"
					/>
				</div>

				<button
					className="rounded bg-neutral-800 px-4 py-2 text-neutral-200 hover:bg-neutral-700"
					type="submit"
				>
					登录
				</button>
			</form>
			<div></div>
		</div>
	);
}
