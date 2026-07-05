insert into public.cities (
  slug, title, summary, description, city, province, category, budget_level,
  recommended_days, recommended_duration, recommended_season, suitable_for, tags,
  cover_image_url, hero_image_url, gallery, average_cost, difficulty, address, transport,
  tips, highlights, route_suggestions, featured
) values
(
  'beijing-hutong-museum',
  '北京胡同与博物馆慢行',
  '适合第一次来北京的人，把胡同晨光、博物馆和老城步行连成一条低压力路线。',
  '北京不只适合打卡地标，也适合把早晨留给胡同，把下午留给博物馆，把傍晚留给老城街巷。路线强调公共交通可达、步行强度可控和人文密度。',
  '北京', '北京', '历史文化', '中等', 4, '4 天 3 晚', '四季皆宜',
  array['朋友','亲子','长辈'], array['胡同','博物馆','City Walk','少走路'],
  'https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1528460033278-a6ba57020470?auto=format&fit=crop&w=1400&q=85'],
  '人均 1800-3200 元', '轻松', '北京市东城区、西城区', '地铁 1/2/6/8 号线串联老城核心区域',
  array['热门博物馆建议提前预约','胡同拍摄请尊重居民生活'],
  '[{"title":"老城肌理","text":"用清晨时段避开人流，适合慢走和拍街景。"},{"title":"博物馆密度","text":"一天只安排 1-2 个重点馆，避免信息过载。"}]'::jsonb,
  '[{"title":"Day 1","text":"前门与大栅栏步行，傍晚看天安门周边夜色。"},{"title":"Day 2","text":"故宫或国博深度参观，晚上安排胡同小馆。"}]'::jsonb,
  true
),
(
  'hangzhou-lake-tea',
  '杭州湖畔与茶山两日',
  '把西湖晨雾、龙井茶山和城市慢生活放在一起，适合轻松周末。',
  '这是一条低强度杭州路线，适合想要自然风景和城市舒适感的人。上午看湖，下午进茶山，晚上留给湖滨和小餐馆。',
  '杭州', '浙江', '山水风景', '中等', 2, '2 天 1 晚', '春季',
  array['情侣','朋友','独行'], array['湖畔','茶山','拍照','轻松'],
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85'],
  '人均 1200-2400 元', '轻松', '杭州市西湖区', '地铁加步行，茶山段建议打车',
  array['春季茶山周末人流较多','湖边早晚温差明显'],
  '[{"title":"晨雾湖面","text":"清晨光线柔和，适合拍水面和人物。"},{"title":"茶山停留","text":"给下午留出慢坐喝茶时间，不要赶景点。"}]'::jsonb,
  '[{"title":"Day 1","text":"西湖晨走，午后龙井茶山，夜晚湖滨散步。"},{"title":"Day 2","text":"灵隐周边轻徒步，下午咖啡馆或书店收尾。"}]'::jsonb,
  true
)
on conflict (slug) do nothing;

insert into public.scenery (
  slug, title, summary, description, city, province, category, budget_level,
  recommended_days, recommended_duration, recommended_season, suitable_for, tags,
  cover_image_url, hero_image_url, gallery, average_cost, difficulty, address, transport,
  tips, highlights, route_suggestions, featured
) values
(
  'guilin-karst-river',
  '桂林山水长镜头',
  '适合把山水、河流和村落放进同一段旅行影像里的自然路线。',
  '桂林适合放慢节奏，从河面、山影和村落之间感受中国山水的空间层次。建议避开过满景点清单，给水边和乡间路留出停留。',
  '桂林', '广西', '山川', '中等', 3, '3 天', '春季',
  array['朋友','摄影','家庭'], array['自然风光','摄影','山水','公路'],
  'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1519904981063-b0cf448d479e?auto=format&fit=crop&w=1400&q=85'],
  '人均 1600-3000 元', '适中', '桂林及阳朔周边', '高铁到桂林，城际段可包车或打车',
  array['雨季注意水位和天气','拍摄日出需提前确认机位'],
  '[{"title":"山水层次","text":"早晚光线更容易拍出山影和雾气。"},{"title":"慢停留","text":"不要把所有景点压缩在一天。"}]'::jsonb,
  '[{"title":"Day 1","text":"桂林市区抵达与两江四湖夜色。"},{"title":"Day 2","text":"阳朔山水与乡间骑行。"}]'::jsonb,
  true
),
(
  'suzhou-garden-water-town',
  '苏州园林与水巷',
  '适合偏爱江南、园林、窗影和水面倒影的慢旅行。',
  '苏州的风景不靠宏大，而靠细节。园林、老街、水巷和茶室适合在同一条慢路线里展开。',
  '苏州', '江苏', '古镇水乡', '中等', 2, '2 天', '秋季',
  array['情侣','长辈','独行'], array['园林','水巷','江南','拍照'],
  'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1565623833408-d77e39b88af6?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85'],
  '人均 1000-2200 元', '轻松', '苏州市姑苏区', '高铁到苏州，市内地铁和步行为主',
  array['园林建议错峰','老街拍照注意行人动线'],
  '[{"title":"窗景与水面","text":"园林适合慢看，不建议赶多个园子。"},{"title":"夜色水巷","text":"傍晚水面反光更有氛围。"}]'::jsonb,
  '[{"title":"Day 1","text":"拙政园或留园，下午平江路。"},{"title":"Day 2","text":"山塘街与茶馆慢坐。"}]'::jsonb,
  true
)
on conflict (slug) do nothing;

insert into public.foods (
  slug, title, summary, description, city, province, category, budget_level,
  recommended_days, recommended_duration, recommended_season, suitable_for, tags,
  cover_image_url, hero_image_url, gallery, average_cost, difficulty, address, transport,
  tips, highlights, route_suggestions, featured
) values
(
  'chengdu-night-market-hotpot',
  '成都夜市与火锅路线',
  '从茶馆到夜市，再到火锅，把成都的松弛和烟火气串起来。',
  '成都美食路线不只吃辣，也要留时间给茶馆、街边小吃和夜市。适合晚上慢慢展开，不要把午晚餐排得太密。',
  '成都', '四川', '火锅', '中等', 2, '2 天', '四季皆宜',
  array['朋友','年轻人','情侣'], array['火锅','夜市','茶馆','烟火气'],
  'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85'],
  '人均 300-800 元/日', '轻松', '成都锦江区、武侯区', '地铁加步行，夜间可打车',
  array['不能吃辣可提前备注鸳鸯锅','夜市注意保管随身物品'],
  '[{"title":"茶馆开场","text":"下午茶馆能让节奏慢下来。"},{"title":"夜市收尾","text":"把正餐和小吃错开，体验更舒服。"}]'::jsonb,
  '[{"title":"Day 1","text":"人民公园茶馆，晚上火锅。"},{"title":"Day 2","text":"街区小吃和夜市散步。"}]'::jsonb,
  true
),
(
  'guangzhou-morning-tea',
  '广州早茶与骑楼街区',
  '用早茶、骑楼和老街步行理解广州的日常生活。',
  '广州美食路线适合从早茶开始，午后走骑楼街区，晚上再安排广府菜或糖水。',
  '广州', '广东', '早茶', '中等', 2, '2 天', '四季皆宜',
  array['亲子','长辈','朋友'], array['早茶','骑楼','糖水','老字号'],
  'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=85'],
  '人均 280-700 元/日', '轻松', '广州越秀区、荔湾区', '地铁 1/2/6 号线覆盖核心区域',
  array['早茶建议提前排队或预约','夏季注意防晒和补水'],
  '[{"title":"早茶仪式感","text":"早茶最好安排在上午，不要赶时间。"},{"title":"骑楼步行","text":"午后适合走老街和糖水店。"}]'::jsonb,
  '[{"title":"Day 1","text":"早茶、陈家祠、上下九。"},{"title":"Day 2","text":"越秀老街与珠江夜色。"}]'::jsonb,
  true
)
on conflict (slug) do nothing;

insert into public.cultures (
  slug, title, summary, description, city, province, category, budget_level,
  recommended_days, recommended_duration, recommended_season, suitable_for, tags,
  cover_image_url, hero_image_url, gallery, average_cost, difficulty, address, transport,
  tips, highlights, route_suggestions, featured
) values
(
  'xian-city-wall-museum',
  '西安城墙与博物馆深度线',
  '适合想看历史层次、城墙、博物馆和老街烟火的人。',
  '西安的人文体验适合按时间层次展开：城墙、博物馆、老街和夜晚小吃共同构成一条有厚度的路线。',
  '西安', '陕西', '博物馆', '中等', 3, '3 天', '春季',
  array['朋友','亲子','历史爱好者'], array['历史文化','博物馆','老街','夜游'],
  'https://images.unsplash.com/photo-1589820296156-2454bb8a6ad1?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1400&q=85'],
  '人均 1500-2800 元', '适中', '西安市碑林区、雁塔区', '地铁与步行为主，兵马俑段建议专线或包车',
  array['热门博物馆需提前预约','夏季白天较晒'],
  '[{"title":"历史层次","text":"把博物馆和城墙分开安排更舒服。"},{"title":"夜晚烟火","text":"晚间适合老街与小吃，不宜再加重景点。"}]'::jsonb,
  '[{"title":"Day 1","text":"城墙与碑林。"},{"title":"Day 2","text":"陕历博或大雁塔片区。"}]'::jsonb,
  true
),
(
  'shanghai-lilong-art',
  '上海里弄与艺术街区',
  '从里弄、展览和咖啡馆里看见上海的日常质感。',
  '上海的人文路线适合用街区串联，不必只看地标。里弄、书店、展览和咖啡馆更能呈现城市生活肌理。',
  '上海', '上海', '历史街区', '高品质', 2, '2 天', '秋季',
  array['情侣','朋友','独行'], array['里弄','展览','咖啡馆','City Walk'],
  'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1528460033278-a6ba57020470?auto=format&fit=crop&w=1400&q=85'],
  '人均 1800-3600 元', '轻松', '上海黄浦区、静安区、徐汇区', '地铁和步行为主',
  array['展览注意闭馆日','街区拍摄注意居民隐私'],
  '[{"title":"街区质感","text":"适合用半天走一个区域。"},{"title":"展览停留","text":"给展览留足时间，不和多个远距离点硬拼。"}]'::jsonb,
  '[{"title":"Day 1","text":"武康路、衡复街区与咖啡馆。"},{"title":"Day 2","text":"外滩源、展览与夜景。"}]'::jsonb,
  true
)
on conflict (slug) do nothing;

insert into public.entertainments (
  slug, title, summary, description, city, province, category, budget_level,
  recommended_days, recommended_duration, recommended_season, suitable_for, tags,
  cover_image_url, hero_image_url, gallery, average_cost, difficulty, address, transport,
  tips, highlights, route_suggestions, featured
) values
(
  'chongqing-night-cruise',
  '重庆山城夜游',
  '把轻轨、江岸、坡道和夜景放进一条立体城市夜游路线。',
  '重庆娱乐体验最迷人的部分在夜晚。路线适合从傍晚开始，结合轻轨穿楼、江岸步行和夜景餐厅。',
  '重庆', '重庆', '夜游', '中等', 2, '2 晚', '秋季',
  array['朋友','情侣','年轻人'], array['夜景','轻轨','拍照','山城'],
  'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1400&q=85'],
  '人均 600-1400 元', '适中', '重庆渝中区、南岸区', '轨道交通加步行，坡道较多',
  array['穿舒适鞋','雨天注意路面湿滑'],
  '[{"title":"立体交通","text":"轻轨和坡道本身就是体验。"},{"title":"夜景节奏","text":"不要把多个夜景点塞在同一晚。"}]'::jsonb,
  '[{"title":"Night 1","text":"解放碑、洪崖洞外围和江岸步行。"},{"title":"Night 2","text":"南山或江景餐厅。"}]'::jsonb,
  true
),
(
  'shenzhen-seaside-weekend',
  '深圳海边周末与展览',
  '适合年轻人周末轻旅行，把海边、展览和夜生活组合起来。',
  '深圳娱乐路线适合轻量安排：白天看海或展览，傍晚沿海散步，晚上进商圈或音乐现场。',
  '深圳', '广东', '展览', '中等', 2, '2 天', '夏季',
  array['年轻人','朋友','情侣'], array['海边','展览','Livehouse','周末'],
  'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=1400&q=85'],
  '人均 1200-2600 元', '轻松', '深圳南山区、盐田区', '地铁加打车，海边段注意距离',
  array['夏季注意防晒','演出类活动需提前购票'],
  '[{"title":"海边松弛","text":"把海边放在傍晚更舒服。"},{"title":"城市活动","text":"展览和音乐现场适合作为夜晚补充。"}]'::jsonb,
  '[{"title":"Day 1","text":"展览、咖啡馆和商圈夜晚。"},{"title":"Day 2","text":"海边散步与日落。"}]'::jsonb,
  true
)
on conflict (slug) do nothing;

insert into public.featured_topics (
  slug, title, summary, description, city, province, category, budget_level,
  recommended_days, recommended_duration, recommended_season, suitable_for, tags,
  cover_image_url, hero_image_url, gallery, average_cost, difficulty, address, transport,
  tips, highlights, route_suggestions, featured
) values
(
  'jiangnan-rail-weekend',
  '高铁串联江南慢周末',
  '上海、苏州、杭州之间用高铁轻松衔接，适合周末延长线。',
  '这条精选专题把江南三座城市拆成低压力路线：城市街区、园林水巷、湖畔茶山，用高铁连接但不赶路。',
  '上海 / 苏州 / 杭州', '华东', '高铁旅行', '中等', 5, '5 天', '春季',
  array['朋友','情侣','长辈'], array['高铁','江南','慢旅行','City Walk'],
  'https://images.unsplash.com/photo-1535535112387-56ffe8db21ff?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1400&q=85'],
  '人均 3000-5600 元', '轻松', '上海、苏州、杭州', '高铁加市内地铁',
  array['高铁票节假日提前购买','不要每天换城市'],
  '[{"title":"高铁衔接","text":"城市之间移动短，适合多城市但不疲惫。"},{"title":"慢旅行密度","text":"每天只安排一个核心区域。"}]'::jsonb,
  '[{"title":"Day 1-2","text":"上海街区与夜景。"},{"title":"Day 3","text":"苏州园林与水巷。"},{"title":"Day 4-5","text":"杭州湖畔与茶山。"}]'::jsonb,
  true
),
(
  'southwest-food-night',
  '西南烟火夜游路线',
  '成都与重庆组合，主打夜市、火锅、茶馆和山城夜色。',
  '这条专题适合喜欢美食和夜景的人，用成都的松弛和重庆的立体夜色形成对照。',
  '成都 / 重庆', '西南', '美食特辑', '中等', 4, '4 天', '秋季',
  array['朋友','年轻人','情侣'], array['火锅','夜市','山城','茶馆'],
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1400&q=85',
  'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?auto=format&fit=crop&w=1800&q=85',
  array['https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=85'],
  '人均 2400-4600 元', '适中', '成都、重庆', '高铁连接，市内轨道交通为主',
  array['重口味餐饮不要连续安排太密','重庆坡多，注意鞋子'],
  '[{"title":"烟火对照","text":"成都慢，重庆立体，组合有节奏差。"},{"title":"夜游重点","text":"晚间是这条路线的核心体验。"}]'::jsonb,
  '[{"title":"Day 1-2","text":"成都茶馆、夜市和火锅。"},{"title":"Day 3-4","text":"重庆轻轨、江岸和夜景。"}]'::jsonb,
  true
)
on conflict (slug) do nothing;

insert into public.metro_cities (city_name_zh, city_name_en)
values
  ('北京', 'Beijing'),
  ('上海', 'Shanghai'),
  ('广州', 'Guangzhou'),
  ('深圳', 'Shenzhen'),
  ('杭州', 'Hangzhou'),
  ('成都', 'Chengdu')
on conflict (city_name_zh) do nothing;

with city as (select id from public.metro_cities where city_name_zh = '北京')
insert into public.metro_lines (city_id, line_name_zh, line_name_en, color)
select id, '1号线', 'Line 1', '#b83a35' from city
union all select id, '2号线', 'Line 2', '#2f5f4f' from city
on conflict (city_id, line_name_zh) do nothing;

with line as (
  select id from public.metro_lines
  where line_name_zh = '1号线'
    and city_id = (select id from public.metro_cities where city_name_zh = '北京')
)
insert into public.metro_stations (line_id, station_name_zh, station_name_en, station_order)
select id, '天安门东', 'Tiananmen East', 1 from line
union all select id, '王府井', 'Wangfujing', 2 from line
union all select id, '建国门', 'Jianguomen', 3 from line
union all select id, '国贸', 'Guomao', 4 from line
on conflict (line_id, station_order) do nothing;

insert into public.recommendation_tags (tag_name, tag_group)
values
  ('美食', '偏好'),
  ('景点', '偏好'),
  ('打卡拍照', '偏好'),
  ('游乐项目', '偏好'),
  ('博物馆', '偏好'),
  ('夜景', '偏好'),
  ('City Walk', '偏好'),
  ('购物', '偏好'),
  ('亲子', '偏好'),
  ('自然风光', '偏好'),
  ('历史文化', '偏好')
on conflict (tag_name) do nothing;
