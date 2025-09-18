[![使用 Vercel 部署](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fsaleor%2Fstorefront&env=NEXT_PUBLIC_SALEOR_API_URL&envDescription=Full%20Saleor%20GraphQL%20endpoint%20URL%2C%20eg%3A%20https%3A%2F%2Fstorefront1.saleor.cloud%2Fgraphql%2F&project-name=my-saleor-storefront&repository-name=my-saleor-storefront&demo-title=Saleor%20Next.js%20Storefront&demo-description=Starter%20pack%20for%20building%20performant%20e-commerce%20experiences%20with%20Saleor.&demo-url=https%3A%2F%2Fstorefront.saleor.io%2F&demo-image=https%3A%2F%2Fstorefront-d5h86wzey-saleorcommerce.vercel.app%2Fopengraph-image.png%3F4db0ee8cf66e90af)
[![查看演示](https://img.shields.io/badge/VIEW%20DEMO-DFDFDF?style=for-the-badge)](https://storefront.saleor.io)

![Next.js 店面](./public/screenshot.png)

<div align="center">
  <h1>Saleor Next.js 店面</h1>
  使用 <a href="https://github.com/saleor/saleor">Saleor</a> 构建高性能电子商务体验的入门套件。
</div>

<div align="center">
  <a href="https://saleor.io/">网站</a>
  <span> • </span>
  <a href="https://docs.saleor.io/docs/3.x">文档</a>
  <span> • </span>
  <a href="https://saleor.io/roadmap">路线图</a>
  <span> • </span>
  <a href="https://twitter.com/getsaleor">推特</a>
  <span> • </span>
  <a href="https://saleor.io/discord">Discord</a>
</div>

<br/>

<div align="center">

[![店面路线图](https://img.shields.io/badge/ROADMAP-EFEFEF?style=for-the-badge)](https://saleor.io/roadmap)

</div>

> [!TIP]
> 有问题或疑问？请查看我们的 [Discord](https://saleor.io/discord) 频道寻求帮助。

## 功能

- **Next.js 15**: 基于文件的路由、React 19、快速刷新、图像优化等。
- **App Router**: 使用 React 服务器组件、数据缓存和异步组件。
- **TypeScript**: 强类型代码库和 GraphQL 有效负载，采用严格模式。
- **GraphQL 最佳实践**: 使用 GraphQL Codegen 和 `TypedDocumentString` 来减少样板代码和包大小。
- **可定制的 CSS**: TailwindCSS 可以扩展或替换为其他 CSS 解决方案。
- **包含工具**: 预配置了 ESLint、Prettier、Husky、Lint Staged 和 Codegen。

**全局:**

- 动态菜单
- 汉堡菜单
- SEO 数据

**结帐:**

- 单页结帐（包括登录）
- 可移植到其他框架（不使用 Next.js 组件）
- Adyen 集成
- Stripe 集成
- 客户地址簿
- 优惠券和礼品卡

**产品目录:**

- 类别
- 变体选择
- 产品属性
- 图像优化

**我的帐户:**

- 订单完成
- 订单详情

## 快速入门

### 1. 创建 Saleor 后端实例

要快速开始使用后端，请在 [Saleor Cloud](https://cloud.saleor.io/?utm_source=storefront&utm_medium=github) 上使用免费的开发者帐户。

或者，您可以[使用 docker 在本地运行 Saleor](https://docs.saleor.io/docs/3.x/setup/docker-compose?utm_source=storefront&utm_medium=github)。

### 2. 克隆店面

#### [选项 1] 使用命令行工具

通过运行以下命令安装或更新到最新版本的 [Saleor CLI](https://docs.saleor.io/docs/3.x/cli)：

```bash
npm i -g @saleor/cli@latest
```

克隆店面、安装依赖项并连接到提供的 Saleor 实例主机名

```bash
saleor storefront create --url https://{SALEOR_HOSTNAME}/graphql/
```

#### [选项 2] 手动安装

克隆仓库：

```bash
git clone https://github.com/saleor/storefront.git
```

将环境变量从 `.env.example` 复制到 `.env`：

```bash
cp .env.example .env
```

编辑 `.env` 并将 `NEXT_PUBLIC_SALEOR_API_URL` 设置为您的 Saleor GraphQL 端点 URL，例如 `https://example.saleor.cloud/graphql/`。

然后，[安装 `pnpm`](https://pnpm.io/installation) 并运行以下命令以安装仓库中的所有依赖项：

```bash
pnpm i
```

## 支付

目前，Saleor 店面支持通过 [Saleor Adyen App](https://docs.saleor.io/docs/3.x/developer/app-store/apps/adyen) 进行支付。要安装和配置支付应用，请转到 Saleor 仪表板中的“应用”部分（应用商店仅在 Saleor Cloud 中可用）。

> 警告：
> 要配置 Adyen 应用，您必须拥有 [Adyen](https://www.adyen.com/) 帐户。

## 开发

要启动开发服务器，请运行以下命令：

```bash
pnpm dev
```

该应用现在正在 `http://localhost:3000` 上运行。

> 注意：
> Saleor 店面是一个 Next.js 应用。如果您不熟悉 Next.js，我们建议您阅读 [Next.js 文档](https://nextjs.org/docs)（请确保您在侧边栏中选择了“Using App Router”）。

#### GraphQL 查询和突变：

在 `gql` 文件夹中更改或创建新的 GraphQL 查询后，您需要运行以下命令来生成类型和 javascript 查询：

```bash
pnpm run generate
```

### 立即预览内容更改（草稿模式）

访问 `http://{your-host}/api/draft` 以启用禁用缓存的 cookie，以便立即预览目录和内容更改。[在 Next.js 文档中了解有关草稿模式的更多信息。](https://nextjs.org/docs/app/building-your-application/configuring/draft-mode)
