export type MetroStation = {
  zh: string;
  en: string;
};

export type MetroLine = {
  lineNameZh: string;
  lineNameEn: string;
  color: string;
  stations: MetroStation[];
};

export type MetroCity = {
  cityNameZh: string;
  cityNameEn: string;
  lines: MetroLine[];
};

export type MetroRouteResult = {
  city: string;
  summary: string;
  steps: string[];
  fareTip: string;
};

export const metroCities: MetroCity[] = [
  {
    cityNameZh: "北京",
    cityNameEn: "Beijing",
    lines: [
      {
        lineNameZh: "1号线",
        lineNameEn: "Line 1",
        color: "#b83a35",
        stations: [
          { zh: "天安门东", en: "Tian'anmen East" },
          { zh: "王府井", en: "Wangfujing" },
          { zh: "建国门", en: "Jianguomen" },
          { zh: "国贸", en: "Guomao" }
        ]
      },
      {
        lineNameZh: "2号线",
        lineNameEn: "Line 2",
        color: "#2f5f4f",
        stations: [
          { zh: "前门", en: "Qianmen" },
          { zh: "崇文门", en: "Chongwenmen" },
          { zh: "建国门", en: "Jianguomen" },
          { zh: "东直门", en: "Dongzhimen" }
        ]
      }
    ]
  },
  {
    cityNameZh: "上海",
    cityNameEn: "Shanghai",
    lines: [
      {
        lineNameZh: "2号线",
        lineNameEn: "Line 2",
        color: "#5b8b56",
        stations: [
          { zh: "静安寺", en: "Jing'an Temple" },
          { zh: "人民广场", en: "People's Square" },
          { zh: "南京东路", en: "East Nanjing Road" },
          { zh: "陆家嘴", en: "Lujiazui" }
        ]
      },
      {
        lineNameZh: "10号线",
        lineNameEn: "Line 10",
        color: "#8a6f42",
        stations: [
          { zh: "新天地", en: "Xintiandi" },
          { zh: "南京东路", en: "East Nanjing Road" },
          { zh: "豫园", en: "Yuyuan Garden" },
          { zh: "虹桥火车站", en: "Hongqiao Railway Station" }
        ]
      }
    ]
  },
  {
    cityNameZh: "广州",
    cityNameEn: "Guangzhou",
    lines: [
      {
        lineNameZh: "1号线",
        lineNameEn: "Line 1",
        color: "#d5ad4c",
        stations: [
          { zh: "体育西路", en: "Tiyu Xilu" },
          { zh: "公园前", en: "Gongyuanqian" },
          { zh: "陈家祠", en: "Chen Clan Academy" },
          { zh: "长寿路", en: "Changshou Lu" }
        ]
      },
      {
        lineNameZh: "3号线",
        lineNameEn: "Line 3",
        color: "#8f4a3d",
        stations: [
          { zh: "广州塔", en: "Canton Tower" },
          { zh: "珠江新城", en: "Zhujiang New Town" },
          { zh: "体育西路", en: "Tiyu Xilu" },
          { zh: "机场南", en: "Airport South" }
        ]
      }
    ]
  },
  {
    cityNameZh: "深圳",
    cityNameEn: "Shenzhen",
    lines: [
      {
        lineNameZh: "1号线",
        lineNameEn: "Line 1",
        color: "#3f7f67",
        stations: [
          { zh: "世界之窗", en: "Window of the World" },
          { zh: "购物公园", en: "Shopping Park" },
          { zh: "会展中心", en: "Convention & Exhibition Center" },
          { zh: "罗湖", en: "Luohu" }
        ]
      },
      {
        lineNameZh: "2号线",
        lineNameEn: "Line 2",
        color: "#b88942",
        stations: [
          { zh: "蛇口港", en: "Shekou Port" },
          { zh: "世界之窗", en: "Window of the World" },
          { zh: "福田", en: "Futian" },
          { zh: "莲花西", en: "Lianhua West" }
        ]
      }
    ]
  },
  {
    cityNameZh: "杭州",
    cityNameEn: "Hangzhou",
    lines: [
      {
        lineNameZh: "1号线",
        lineNameEn: "Line 1",
        color: "#c76d42",
        stations: [
          { zh: "龙翔桥", en: "Longxiangqiao" },
          { zh: "西湖文化广场", en: "West Lake Cultural Square" },
          { zh: "武林广场", en: "Wulin Square" },
          { zh: "杭州东站", en: "Hangzhou East Railway Station" }
        ]
      },
      {
        lineNameZh: "5号线",
        lineNameEn: "Line 5",
        color: "#6a8b6f",
        stations: [
          { zh: "大运河", en: "Grand Canal" },
          { zh: "西湖文化广场", en: "West Lake Cultural Square" },
          { zh: "建国北路", en: "Jianguo North Road" },
          { zh: "姑娘桥", en: "Guniangqiao" }
        ]
      }
    ]
  },
  {
    cityNameZh: "成都",
    cityNameEn: "Chengdu",
    lines: [
      {
        lineNameZh: "2号线",
        lineNameEn: "Line 2",
        color: "#b45742",
        stations: [
          { zh: "春熙路", en: "Chunxi Road" },
          { zh: "天府广场", en: "Tianfu Square" },
          { zh: "人民公园", en: "People's Park" },
          { zh: "成都东客站", en: "Chengdu East Railway Station" }
        ]
      },
      {
        lineNameZh: "3号线",
        lineNameEn: "Line 3",
        color: "#637d42",
        stations: [
          { zh: "动物园", en: "Chengdu Zoo" },
          { zh: "春熙路", en: "Chunxi Road" },
          { zh: "高升桥", en: "Gaoshengqiao" },
          { zh: "双流西站", en: "Shuangliu West Railway Station" }
        ]
      }
    ]
  }
];

export function getMetroCities() {
  return metroCities;
}

function findCity(cityName: string) {
  return metroCities.find(
    (city) =>
      city.cityNameZh === cityName ||
      city.cityNameEn.toLowerCase() === cityName.toLowerCase()
  );
}

function hasStation(line: MetroLine, stationName: string) {
  return line.stations.some(
    (station) =>
      station.zh === stationName ||
      station.en.toLowerCase() === stationName.toLowerCase()
  );
}

function stationLabel(line: MetroLine, stationName: string) {
  const station = line.stations.find(
    (item) => item.zh === stationName || item.en.toLowerCase() === stationName.toLowerCase()
  );
  return station ? `${station.zh} / ${station.en}` : stationName;
}

function sharedStation(first: MetroLine, second: MetroLine) {
  return first.stations.find((station) => hasStation(second, station.zh));
}

export function planMetroRoute(cityName: string, startStation: string, endStation: string): MetroRouteResult {
  const city = findCity(cityName);

  if (!city) {
    return {
      city: cityName,
      summary: "暂未收录该城市地铁数据",
      steps: ["请先选择北京、上海、广州、深圳、杭州或成都。"],
      fareTip: "建议使用当地地铁 App 或交通卡确认实时票价。"
    };
  }

  const directLine = city.lines.find((line) => hasStation(line, startStation) && hasStation(line, endStation));

  if (directLine) {
    return {
      city: city.cityNameZh,
      summary: `可乘坐${directLine.lineNameZh}，无需换乘。`,
      steps: [
        `从 ${stationLabel(directLine, startStation)} 进站，选择 ${directLine.lineNameZh} / ${directLine.lineNameEn}。`,
        `沿线乘坐，注意站内广播和车厢线路图。`,
        `到达 ${stationLabel(directLine, endStation)} 后下车出站。`
      ],
      fareTip: "可在自动售票机选择终点站购票，也可使用当地交通码刷码进站。"
    };
  }

  for (const startLine of city.lines) {
    if (!hasStation(startLine, startStation)) continue;

    for (const endLine of city.lines) {
      if (startLine === endLine || !hasStation(endLine, endStation)) continue;
      const transfer = sharedStation(startLine, endLine);

      if (transfer) {
        return {
          city: city.cityNameZh,
          summary: `建议乘坐${startLine.lineNameZh}，在${transfer.zh}换乘${endLine.lineNameZh}。`,
          steps: [
            `从 ${stationLabel(startLine, startStation)} 进站，乘坐 ${startLine.lineNameZh} / ${startLine.lineNameEn}。`,
            `在 ${transfer.zh} / ${transfer.en} 下车，按站内导向换乘 ${endLine.lineNameZh} / ${endLine.lineNameEn}。`,
            `继续乘坐至 ${stationLabel(endLine, endStation)} 下车。`
          ],
          fareTip: "购票时选择最终到达站，换乘通常不需要重新出闸。"
        };
      }
    }
  }

  return {
    city: city.cityNameZh,
    summary: "暂未找到合适的模拟线路",
    steps: ["请检查站名是否在当前示例线路中，或换一个附近站点尝试。"],
    fareTip: "静态示例不包含实时运营调整，出行前请以官方地铁信息为准。"
  };
}
