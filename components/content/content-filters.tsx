import { Search } from "lucide-react";
import type { ContentFilters } from "@/lib/content/config";

const cityOptions = ["北京", "上海", "广州", "深圳", "杭州", "成都", "重庆", "西安", "苏州", "长沙"];
const categoryOptions = ["热门城市", "历史文化", "美食", "山水风景", "亲子友好", "夜景", "高铁旅行", "City Walk"];
const budgetOptions = ["经济", "中等", "高品质"];
const daysOptions = ["1", "2", "3", "4", "5", "7"];
const audienceOptions = ["朋友", "亲子", "情侣", "独行", "长辈", "年轻人"];
const seasonOptions = ["春季", "夏季", "秋季", "冬季", "四季皆宜"];
const tagOptions = ["美食", "拍照", "博物馆", "夜游", "自然风光", "非遗", "购物", "少走路"];

function SelectFilter({
  name,
  label,
  value,
  options
}: {
  name: string;
  label: string;
  value?: string | number;
  options: string[];
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-soot/50">
        {label}
      </span>
      <select
        name={name}
        defaultValue={value || ""}
        className="focus-ring w-full rounded-lg border border-soot/12 bg-white/78 px-3 py-3 text-sm text-soot"
      >
        <option value="">全部</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function ContentFiltersBar({ filters }: { filters: ContentFilters }) {
  return (
    <form className="soft-border rounded-lg bg-white/72 p-5 shadow-soft">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_repeat(6,1fr)]">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-soot/50">
            关键词
          </span>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-soot/40" />
            <input
              name="q"
              defaultValue={filters.query || ""}
              placeholder="搜索城市、景点、美食、标签"
              className="focus-ring w-full rounded-lg border border-soot/12 bg-white/78 py-3 pl-10 pr-3 text-sm text-soot"
            />
          </div>
        </label>
        <SelectFilter name="city" label="城市" value={filters.city} options={cityOptions} />
        <SelectFilter name="category" label="分类" value={filters.category} options={categoryOptions} />
        <SelectFilter name="budget" label="预算" value={filters.budget} options={budgetOptions} />
        <SelectFilter name="days" label="天数" value={filters.days} options={daysOptions} />
        <SelectFilter name="audience" label="人群" value={filters.audience} options={audienceOptions} />
        <SelectFilter name="season" label="季节" value={filters.season} options={seasonOptions} />
      </div>
      <div className="mt-4 flex flex-wrap items-end gap-3">
        <SelectFilter name="tag" label="标签" value={filters.tag} options={tagOptions} />
        <button className="focus-ring rounded-full bg-ink px-6 py-3 text-sm font-semibold text-rice transition hover:-translate-y-0.5 hover:bg-moss">
          应用筛选
        </button>
        <a
          href="?"
          className="rounded-full border border-soot/12 px-6 py-3 text-sm text-soot/66 transition hover:bg-white"
        >
          清空
        </a>
      </div>
    </form>
  );
}
