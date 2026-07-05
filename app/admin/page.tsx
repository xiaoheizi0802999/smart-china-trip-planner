import { PageHero } from "@/components/page-hero";
import { requireAdminProfile } from "@/lib/auth";
import { pageHeroImages } from "@/lib/data";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { formatDateTime } from "@/lib/utils";

export const dynamic = "force-dynamic";

type AdminRows = Record<string, unknown>[];

function AdminTable({
  title,
  rows,
  fields
}: {
  title: string;
  rows: AdminRows;
  fields: string[];
}) {
  return (
    <section className="soft-border overflow-hidden rounded-lg bg-rice shadow-soft">
      <div className="border-b border-soot/10 px-5 py-4">
        <h2 className="font-serif text-2xl font-semibold text-ink">{title}</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-porcelain text-soot/62">
            <tr>
              {fields.map((field) => (
                <th key={field} className="px-5 py-3 font-medium">
                  {field}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={String(row.id || index)} className="border-t border-soot/10">
                {fields.map((field) => (
                  <td key={field} className="max-w-[280px] truncate px-5 py-3 text-soot/70">
                    {field.includes("created_at") || field.includes("updated_at")
                      ? formatDateTime(String(row[field] || ""))
                      : String(row[field] ?? "")}
                  </td>
                ))}
              </tr>
            ))}
            {rows.length === 0 ? (
              <tr>
                <td className="px-5 py-6 text-sm text-soot/56" colSpan={fields.length}>
                  暂无数据
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}

async function readAdminTable(
  client: NonNullable<ReturnType<typeof createSupabaseAdminClient>>,
  table: string,
  fields = "*"
) {
  const { data, error } = await client.from(table).select(fields).limit(30);
  return {
    rows: (data || []) as unknown as AdminRows,
    error: error?.message
  };
}

export default async function AdminPage() {
  await requireAdminProfile();
  const admin = createSupabaseAdminClient();

  if (!admin) {
    return (
      <main className="min-h-screen bg-rice">
        <PageHero
          eyebrow="Admin"
          title="缺少服务端 Supabase Key"
          description="请配置 SUPABASE_SERVICE_ROLE_KEY 后再读取管理数据。"
          image={pageHeroImages.night}
          compact
        />
      </main>
    );
  }

  const [
    users,
    cities,
    scenery,
    foods,
    cultures,
    entertainments,
    featured,
    favorites,
    plannerItems,
    plannerInputs,
    plannerResults,
    history,
    orders,
    metroCities,
    metroLines,
    tags
  ] = await Promise.all([
    readAdminTable(admin, "profiles", "user_id,nickname,role,vip_status,daily_quota,used_quota,created_at"),
    readAdminTable(admin, "cities", "id,title,city,category,featured,updated_at"),
    readAdminTable(admin, "scenery", "id,title,city,category,featured,updated_at"),
    readAdminTable(admin, "foods", "id,title,city,category,featured,updated_at"),
    readAdminTable(admin, "cultures", "id,title,city,category,featured,updated_at"),
    readAdminTable(admin, "entertainments", "id,title,city,category,featured,updated_at"),
    readAdminTable(admin, "featured_topics", "id,title,city,category,featured,updated_at"),
    readAdminTable(admin, "favorites", "id,user_id,item_type,title,item_slug,created_at"),
    readAdminTable(admin, "planner_items", "id,user_id,item_type,title,city,priority,created_at"),
    readAdminTable(admin, "planner_inputs", "id,user_id,total_days,pace,budget,status,created_at"),
    readAdminTable(admin, "planner_results", "id,title,user_id,status,is_favorited,created_at"),
    readAdminTable(admin, "generation_history", "id,user_id,quota_cost,created_at"),
    readAdminTable(admin, "vip_orders", "id,user_id,plan_name,price,payment_status,created_at"),
    readAdminTable(admin, "metro_cities", "id,city_name_zh,city_name_en,created_at"),
    readAdminTable(admin, "metro_lines", "id,city_id,line_name_zh,line_name_en,color"),
    readAdminTable(admin, "recommendation_tags", "id,tag_name,tag_group,created_at")
  ]);

  const tableErrors = [
    users,
    cities,
    scenery,
    foods,
    cultures,
    entertainments,
    featured,
    favorites,
    plannerItems,
    plannerInputs,
    plannerResults,
    history,
    orders,
    metroCities,
    metroLines,
    tags
  ].flatMap((table) => (table.error ? [table.error] : []));

  return (
    <main className="min-h-screen bg-rice">
      <PageHero
        eyebrow="Admin Studio"
        title="管理后台"
        description="统一查看公开内容、用户收藏、AI 规划输入与结果、生成历史、VIP 订单、地铁数据和推荐标签。"
        image={pageHeroImages.night}
      />
      <section className="container-shell space-y-8 py-20">
        {tableErrors.length > 0 ? (
          <div className="rounded-lg border border-wine/25 bg-wine/8 px-5 py-4 text-sm leading-7 text-wine">
            {tableErrors.slice(0, 3).join("；")}
          </div>
        ) : null}

        <AdminTable
          title="用户列表"
          rows={users.rows}
          fields={["user_id", "nickname", "role", "vip_status", "daily_quota", "used_quota"]}
        />
        <AdminTable
          title="城市内容"
          rows={cities.rows}
          fields={["id", "title", "city", "category", "featured", "updated_at"]}
        />
        <AdminTable
          title="风景内容"
          rows={scenery.rows}
          fields={["id", "title", "city", "category", "featured", "updated_at"]}
        />
        <AdminTable
          title="美食内容"
          rows={foods.rows}
          fields={["id", "title", "city", "category", "featured", "updated_at"]}
        />
        <AdminTable
          title="人文内容"
          rows={cultures.rows}
          fields={["id", "title", "city", "category", "featured", "updated_at"]}
        />
        <AdminTable
          title="娱乐内容"
          rows={entertainments.rows}
          fields={["id", "title", "city", "category", "featured", "updated_at"]}
        />
        <AdminTable
          title="精选专题"
          rows={featured.rows}
          fields={["id", "title", "city", "category", "featured", "updated_at"]}
        />
        <AdminTable
          title="收藏记录"
          rows={favorites.rows}
          fields={["id", "user_id", "item_type", "title", "item_slug", "created_at"]}
        />
        <AdminTable
          title="加入 AI 规划项目"
          rows={plannerItems.rows}
          fields={["id", "user_id", "item_type", "title", "city", "priority", "created_at"]}
        />
        <AdminTable
          title="AI 规划输入"
          rows={plannerInputs.rows}
          fields={["id", "user_id", "total_days", "pace", "budget", "status", "created_at"]}
        />
        <AdminTable
          title="AI 规划结果"
          rows={plannerResults.rows}
          fields={["id", "title", "user_id", "status", "is_favorited", "created_at"]}
        />
        <AdminTable
          title="AI 生成历史"
          rows={history.rows}
          fields={["id", "user_id", "quota_cost", "created_at"]}
        />
        <AdminTable
          title="VIP 订单记录"
          rows={orders.rows}
          fields={["id", "user_id", "plan_name", "price", "payment_status", "created_at"]}
        />
        <AdminTable
          title="地铁城市数据"
          rows={metroCities.rows}
          fields={["id", "city_name_zh", "city_name_en", "created_at"]}
        />
        <AdminTable
          title="地铁线路数据"
          rows={metroLines.rows}
          fields={["id", "city_id", "line_name_zh", "line_name_en", "color"]}
        />
        <AdminTable
          title="推荐标签管理"
          rows={tags.rows}
          fields={["id", "tag_name", "tag_group", "created_at"]}
        />
      </section>
    </main>
  );
}
