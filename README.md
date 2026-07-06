# 智能中国旅行规划平台

一个可正式部署的中国智能旅行规划平台。网站以风景影像、中国城市旅行氛围、人文街景、美食与旅途镜头为视觉核心，同时保留真实 AI 旅行规划能力：用户可以浏览 Supabase 内容库、搜索筛选、查看详情、收藏、加入 AI 规划，并通过 DeepSeek 生成结构化中国多城市行程。

项目不是静态 Demo。公开内容、收藏、加入规划项目、AI 输入、AI 结果、用户资料、VIP 状态和订单都落入 Supabase，并通过 RLS 做用户数据隔离。

## 功能亮点

- 沉浸式视频首页：全屏动态视频、暗色遮罩、胶片颗粒、GSAP 鼠标景深视差、Framer Motion 滚动浮现。
- 首页右上角迷你纯音乐轮播：默认尝试播放 `A Little Story`，支持 `Summer` 切换、播放暂停和进度控制。
- 真实内容库：城市、风景、美食、人文、娱乐、精选专题全部从 Supabase 查询渲染。
- 搜索与筛选：支持关键词、城市、分类、预算、推荐天数、适合人群、季节、标签过滤。
- 真实详情页：每张卡片进入动态详情页，详情通过 URL slug 从 Supabase 读取。
- 收藏系统：登录用户可收藏内容和 AI 规划结果，刷新后状态保持。
- 加入 AI 规划：详情页和卡片可把内容加入待规划列表，规划页可删除和调整优先级。
- DeepSeek 行程生成：服务端安全调用 DeepSeek API，要求返回结构化 JSON 并保存结果。
- 用户闭环：Supabase Auth 邮箱注册、登录、退出、资料、历史规划、收藏管理。
- VIP 额度：普通用户每日 3 次，VIP 每日 20 次，VIP mock payment 写入订单与会员状态。
- 管理后台：管理员可查看内容表、收藏、规划输入、规划结果、用户、订单、地铁和标签数据。

## 技术栈

- Next.js App Router + React + TypeScript
- Tailwind CSS + Framer Motion + GSAP + Lucide Icons
- Supabase Auth + PostgreSQL + Row Level Security
- Next.js Route Handlers / Server Components
- DeepSeek Chat Completions API
- Vercel 部署

## 页面结构

- `/` 首页，Supabase 内容流 + 视频 Hero
- `/cities` 城市列表，`/cities/[slug]` 城市详情
- `/scenery` 风景列表，`/scenery/[slug]` 风景详情
- `/food` 美食列表，`/food/[slug]` 美食详情
- `/culture` 人文列表，`/culture/[slug]` 人文详情
- `/entertainment` 娱乐列表，`/entertainment/[slug]` 娱乐详情
- `/featured` 精选列表，`/featured/[slug]` 精选详情
- `/planner` AI 行程规划
- `/trips` 我的规划，`/trips/[id]` 规划详情
- `/history` AI 生成历史
- `/favorites` 我的收藏
- `/dashboard` 用户工作台
- `/profile` 个人中心
- `/metro` 地铁路线辅助
- `/vip` VIP 会员
- `/admin` 管理后台
- `/login` 登录注册

## API 路由

- `GET /api/cities`，`GET /api/cities/[slug]`
- `GET /api/scenery`，`GET /api/scenery/[slug]`
- `GET /api/food`，`GET /api/food/[slug]`
- `GET /api/culture`，`GET /api/culture/[slug]`
- `GET /api/entertainment`，`GET /api/entertainment/[slug]`
- `GET /api/featured`，`GET /api/featured/[slug]`
- `GET/POST/DELETE /api/favorites`
- `GET/POST/PATCH/DELETE /api/planner/items`
- `POST /api/planner/generate`
- `GET /api/planner/results`
- `GET/DELETE /api/planner/results/[id]`
- `POST /api/vip/checkout`
- `POST /api/profile/ensure`

## 数据库设计

SQL 文件位于 `supabase/schema.sql`，种子数据位于 `supabase/seed.sql`。

核心表：

- `profiles`：用户昵称、头像、角色、VIP 状态、每日额度和使用次数。
- `cities`：城市旅行内容。
- `scenery`：自然风景内容。
- `foods`：美食内容。
- `cultures`：人文内容。
- `entertainments`：娱乐内容。
- `featured_topics`：精选专题内容。
- `favorites`：用户收藏，支持内容和 AI 规划结果。
- `planner_items`：加入 AI 规划的待规划项目。
- `planner_inputs`：AI 规划请求输入。
- `planner_results`：AI 规划结构化结果。
- `generation_history`：每次 AI 生成历史。
- `vip_orders`：VIP mock payment 订单。
- `metro_cities`、`metro_lines`、`metro_stations`：地铁数据。
- `user_preferences`：用户旅行偏好。
- `recommendation_tags`：推荐标签。

RLS 策略：

- 公开内容表允许匿名和登录用户读取。
- 收藏、规划项目、规划输入、规划结果、历史、偏好、订单仅允许当前用户管理自己的数据。
- 管理员通过 `profiles.role = 'admin'` 读取管理数据。
- 新用户注册后通过 Auth trigger 自动创建 `profiles`。

## 环境变量

复制 `.env.example` 到 `.env.local`：

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key

DEEPSEEK_API_KEY=your-deepseek-api-key
DEEPSEEK_API_URL=https://api.deepseek.com/chat/completions
DEEPSEEK_MODEL=deepseek-v4-flash
```

`DEEPSEEK_API_KEY` 只在服务端读取，不能放到前端。未配置 DeepSeek Key 时，AI 生成接口会返回错误提示，不会用固定假数据冒充生成结果。

## 首页音乐文件

首页右上角迷你音乐轮播读取 `public/audio/summer.mp3` 和 `public/audio/a-little-story.mp3`，默认曲目是 `A Little Story`。上线前请确认音频具备网站使用与分发授权；带声音音频的自动播放可能被浏览器拦截，播放器会保留点击播放入口并静默降级。

## 本地运行

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

打开 `http://localhost:3000`。

## Supabase 初始化

1. 在 Supabase 创建项目。
2. 打开 SQL Editor，执行 `supabase/schema.sql`。
3. 再执行 `supabase/seed.sql` 初始化内容、地铁数据和标签。
4. 在 Project Settings → API 复制 Supabase URL、Anon Key、Service Role Key。
5. 将环境变量写入 `.env.local`。
6. 在 Authentication → URL Configuration 中配置本地和线上回调地址。

将用户设为管理员：

```sql
update public.profiles
set role = 'admin'
where user_id = '用户 uuid';
```

## DeepSeek 配置

1. 申请 DeepSeek API Key。
2. 设置 `DEEPSEEK_API_KEY`。
3. 默认接口为 `https://api.deepseek.com/chat/completions`。
4. 默认模型为 `deepseek-v4-flash`。

生成流程：

1. 前端提交城市、天数、偏好、预算、节奏和补充需求。
2. 后端读取当前用户、额度和 `planner_items`。
3. 后端组织 Prompt 并调用 DeepSeek。
4. 校验返回 JSON 结构。
5. 保存 `planner_inputs`、`planner_results`、`generation_history`。
6. 扣减用户每日额度并返回结构化结果。

## 部署到 Vercel

1. 将项目上传到 GitHub。
2. 在 Vercel 导入仓库。
3. 添加 `.env.example` 中列出的全部环境变量。
4. Build Command 使用 `pnpm build`。
5. 部署后在 Supabase Auth 中加入 Vercel 域名作为 Site URL 和 Redirect URL。
6. 确认 Supabase SQL 已执行，内容列表不为空。

## 验证命令

```bash
pnpm lint
pnpm test
pnpm build
```

## 项目截图位置

建议部署后将截图放到：

```text
public/screenshots/home.png
public/screenshots/planner.png
public/screenshots/cities.png
public/screenshots/dashboard.png
public/screenshots/vip.png
```

## 可写进简历的项目描述

从 0 到 1 开发「智能中国旅行规划平台」：基于 Next.js App Router、TypeScript、Supabase Auth/PostgreSQL/RLS 和 DeepSeek API，实现真实内容库、搜索筛选、动态详情页、收藏、加入 AI 规划、AI 个性化中国多城市旅行路线生成、会员额度系统、VIP mock payment、历史规划、地铁路线辅助和管理员后台。项目包含完整数据库建模、权限隔离、Prompt 编排、结构化 JSON 渲染、响应式高级旅行品牌 UI、GSAP/Framer Motion 动效和 Vercel 部署配置。
