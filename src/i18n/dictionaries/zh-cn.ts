import type { Dictionary } from "./en";

const zhCn: Dictionary = {
  meta: {
    title: "NukeGlass · 首尔旅行 AI 眼镜",
    description:
      "按天租用 Ray-Ban Meta 或 Oakley Meta AI 眼镜。在仁川机场取还，询问招牌和菜单，用耳朵听步行导航，出境前归还。",
  },
  nav: {
    glasses: "眼镜",
    how: "使用流程",
    guide: "连接指南",
    faq: "常见问题",
    myBooking: "我的预订",
    book: "立即预订",
    menu: "菜单",
    close: "关闭",
    language: "语言",
    skip: "跳到正文",
    themeDark: "切换到深色模式",
    themeLight: "切换到浅色模式",
  },
  footer: {
    about:
      "为来韩旅客提供的 AI 眼镜。在仁川机场取还。本网站所有日期和时间均为首尔时间（KST）。",
    trademark:
      "Ray-Ban、Oakley 和 Meta 是其各自所有者的商标。NukeGlass 是独立的租赁服务。",
    explore: "浏览",
    help: "帮助",
    credits: "图片来源",
    modified: "图片已为本网站裁剪和缩放。",
    illustrative: "产品图片、场景图片和视频中的眼镜与人物均为 AI 生成的示意画面。",
  },
  common: {
    perDay: "${price} / 天",
    aDay: "每天 ${price}",
    kst: "所有日期和时间均为首尔时间（KST）。",
  },
  hero: {
    titleA: "首尔旅行，",
    titleB: "更轻松。",
    subA: "按天租用 Ray-Ban Meta 或 Oakley Meta AI 眼镜。",
    subB: "询问招牌和菜单。不用低头，也能听到地图导航。",
    cta: "选择眼镜",
    pause: "暂停视频",
    play: "播放视频",
    srDescription:
      "一段短片：戴着眼镜的游客在首尔的一天，在宫殿拍照，在韩屋小巷听导航，在小摊询问食物，在电车上调高音量，在江边免手持通话，把眼镜放进充电盒。",
    videoNote: "AI 生成的示意视频。眼镜没有屏幕，回答以语音播放。",
  },
  home: {
    statement: [
      "戴上的那一刻，",
      "旅行就不一样了。",
      "问一问眼前的招牌，",
      "把看到的原样拍下来，",
      "音乐和通话就在耳边。",
      "手机放在口袋里就好。",
    ],
    stageTitle: "一副眼镜，就能做到这些。",
    momentsTitle: "戴上之后，就会忘了它的存在。",
    moments: [
      {
        line: "双手插口袋，导航在耳边。",
        alt: "双手插在大衣口袋里走在韩屋小巷的游客",
      },
      {
        line: "轻点或滑动镜腿，控制音乐和音量。",
        alt: "在电车上轻触眼镜侧面的男子",
      },
      { line: "问问眼前的食物是什么。", alt: "在小吃摊前看着串串微笑的游客" },
      {
        line: "两手都拿着咖啡，也能接电话。",
        alt: "在汉江边拿着咖啡免手持通话的女子",
      },
    ],
    howTitle: "这样用就行",
    steps: [
      {
        line: "首先，选择眼镜和日期。",
        detail: "按天预订。用 Google 登录，之后可随时查看预订。",
      },
      {
        line: "然后在仁川机场取货。",
        detail:
          "我们会在您选择的时间于第 1 或第 2 航站楼与您会合。确切的会合地点会随确认信息发送。",
      },
      {
        line: "五分钟与手机配对。",
        detail: "安装免费的 Meta AI 应用，在手机旁打开眼镜盒，按提示操作即可。",
      },
      {
        line: "出境前归还。",
        detail: "归还当天在机场交回眼镜盒。每副眼镜都会清洁、充电并重置。",
      },
    ],
    modelsTitle: "五款眼镜，一天起租。",
    priceBefore: "眼镜每天",
    priceAfter: "起。",
    priceBody:
      "每次租赁附带充电盒和 USB-C 数据线。按自然日计费，取货日和归还日都计算在内；租 4–6 天享 9 折，7 天及以上享 8 折。价格以美元计。",
    seeAll: "查看全部五款",
    faqTitle: "你想问的，先回答你",
    faq: [
      {
        q: "需要自带手机吗？",
        a: "需要。眼镜与 iPhone 或 Android 上免费的 Meta AI 应用配对，并使用手机的流量或 Wi-Fi。",
      },
      {
        q: "电池能用多久？",
        a: "足够一天的大部分观光。Ray-Ban Meta Gen 2 最长 8 小时，放回充电盒休息片刻还能再用。",
      },
      {
        q: "能看懂韩语招牌、听懂韩语吗？",
        a: "翻译功能由 Meta AI 提供，支持的语言会不断变化。我们在交付前逐台测试当前的韩语支持，并告诉您当天可用的功能。",
      },
      {
        q: "眼镜会提供步行导航吗？",
        a: "导航由手机提供。在 Naver 地图或 Google 地图中开始步行导航，语音会通过眼镜的开放式扬声器播放，语言取决于应用设置。",
      },
      {
        q: "我戴有度数的眼镜。",
        a: "我们的镜框配有平光或太阳镜片，不含度数。配合隐形眼镜使用效果很好。",
      },
      {
        q: "可以随处拍摄吗？",
        a: "在韩国，未经同意拍摄他人可能违法。录像时镜框上的指示灯会亮起。部分宫殿建筑禁止拍照。",
      },
      {
        q: "如果丢失或损坏怎么办？",
        a: "请立即联系我们。轻微划痕免费；维修和丢失有固定上限，并收取可退还的押金。详情请见价格与租赁条款。",
      },
    ],
    closingA: "第一块招牌，",
    closingB: "正在等你。",
    closingBody: "今天预订，在仁川机场取货，第一个下午就能读懂首尔。",
    lineupTitle: "选一副适合你的。",
    lineupBody:
      "Ray-Ban Meta 与 Oakley Meta 的五款镜框。同样的 AI，不同的脸型。",
    compare: "比较五款",
    bandLine: "菜单和招牌，都在耳边。",
    bandBody: "晚上七点的广藏市场，早上九点的宫殿，直到末班车。边走边问就好。",
    calcBody: "选择眼镜和天数。取货日和归还日都计算在内。",
    calcGlasses: "眼镜",
    calcDays: "天数",
    calcTotal: "合计",
    calcSave: "长租折扣为你节省 ${n}。",
    calcNoSave: "租 4 天以上享 9 折。",
    calcPerDay: "平均每天 ${n}",
    calcBook: "预订这副眼镜",
  },
  glassesPage: {
    metaTitle: "五款眼镜",
    metaDescription: "在首尔按天租用的 Ray-Ban Meta 和 Oakley Meta AI 眼镜。",
    title: "五款眼镜",
    intro:
      "每款都配有摄像头、开放式扬声器和 Meta AI。选择适合您脸型和行程的镜框。",
    book: "预订这款",
    details: "功能与指南",
    compareTitle: "对比",
    spec: "规格",
    bestFor: "适合",
    perDayRow: "每天",
  },
  detail: {
    includes: "附带充电盒和 USB-C 数据线。",
    chooseDates: "选择日期",
    featuresTitle: "在首尔能做什么",
    specsTitle: "规格",
    guideTitle: "五分钟完成设置",
    etiquetteTitle: "在首尔需要知道的事",
    returnTitle: "归还之前",
    faqTitle: "关于这款眼镜的问题",
    othersTitle: "其他四款",
  },
  closerLook: {
    title: "细看每一处。",
    models: {
      "ray-ban-meta-wayfarer": {
        design: {
          label: "Wayfarer 设计",
          body: "经典 Wayfarer 镜框。摄像头、扬声器和电池都藏在镜框里，远远看去就是一副普通眼镜。",
          alt: "正面看到的黑色 Wayfarer 款智能眼镜",
        },
        camera: {
          label: "1200 万像素摄像头",
          body: "超广角摄像头可拍 1200 万像素照片和 3K 视频。按一下拍摄按钮拍照，长按录像。录像时正面的指示灯会亮起，让周围的人知道。",
          alt: "小摄像头镜头的特写",
        },
        ask: {
          label: "问 Meta AI",
          body: "说 “Hey Meta, look and tell me what this is.”，眼镜会看一眼前方，在你耳边回答。Meta AI 能识别和回答的语言会不断变化，我们在交付前逐台检查，并告诉您当天可用的功能。手机需要有流量或 Wi-Fi。",
          alt: "眼镜正面，镜框角上的小灯亮着白光",
        },
        audio: {
          label: "开放式扬声器",
          body: "扬声器就在耳朵上方。音乐、通话和地图 App 的步行导航都能听到，同时还能听见街上的声音和过马路的提示音。",
          alt: "靠近耳朵一端的镜腿下侧，有小小的扬声器开孔",
        },
        control: {
          label: "触控与语音",
          body: "轻点或滑动右侧镜腿的触控板控制音乐和音量，提问时直接说 “Hey Meta”。手机可以一直放在口袋里。",
          alt: "右侧镜腿外侧的触控板和上方的拍摄按钮",
        },
        battery: {
          label: "电池与充电盒",
          body: "充一次电最长可用 8 小时。景点之间把眼镜折好放进充电盒，在包里就能充电。附带 USB-C 数据线。",
          alt: "打开的棕色充电盒里折叠好的眼镜和 USB-C 数据线",
        },
        lenses: {
          label: "平光或太阳镜片",
          body: "这款配平光或太阳镜片，不含度数。戴隐形眼镜即可正常使用。",
          alt: "并排的两副眼镜，一副平光镜片，一副深色太阳镜片",
        },
      },
      "ray-ban-meta-skyler": {
        design: {
          label: "Skyler 设计",
          body: "适合小脸的柔和猫眼造型。摄像头、扬声器和电池都藏在镜框里，看起来就像普通太阳镜。",
          alt: "正面看的白色猫眼智能眼镜和棕色镜片",
        },
        camera: {
          label: "1200 万像素摄像头",
          body: "超广角摄像头可拍 1200 万像素照片和 3K 视频。按一下拍摄按钮拍照，长按录像。录像时正面的指示灯会亮起，让周围的人知道。",
          alt: "小摄像头镜头的特写",
        },
        ask: {
          label: "问 Meta AI",
          body: "说 “Hey Meta, look and tell me what this is.”，眼镜会看一眼前方，在你耳边回答。Meta AI 能识别和回答的语言会不断变化，我们在交付前逐台检查，并告诉您当天可用的功能。手机需要有流量或 Wi-Fi。",
          alt: "眼镜正面，镜框角上的小灯亮着白光",
        },
        audio: {
          label: "开放式扬声器",
          body: "扬声器就在耳朵上方。音乐、通话和地图 App 的步行导航都能听到，同时还能听见街上的声音和过马路的提示音。",
          alt: "靠近耳朵一端的镜腿下侧，有小小的扬声器开孔",
        },
        control: {
          label: "触控与语音",
          body: "轻点或滑动右侧镜腿的触控板控制音乐和音量，提问时直接说 “Hey Meta”。手机可以一直放在口袋里。",
          alt: "右侧镜腿外侧的触控板和上方的拍摄按钮",
        },
        battery: {
          label: "电池与充电盒",
          body: "充一次电最长可用 8 小时。景点之间把眼镜折好放进充电盒，在包里就能充电。附带 USB-C 数据线。",
          alt: "打开的棕色充电盒里折叠好的眼镜和 USB-C 数据线",
        },
        lenses: {
          label: "透明或太阳镜片",
          body: "这副眼镜配透明镜片或太阳镜片，不含度数。戴隐形眼镜的话可以直接使用。",
          alt: "眼镜正面，棕色太阳镜片映着光",
        },
      },
      "ray-ban-meta-blayzer-optics": {
        design: {
          label: "Blayzer 设计",
          body: "看起来像普通眼镜的方形光学镜框。摄像头、扬声器和电池都藏在镜框里。",
          alt: "正面看的透明方形智能眼镜",
        },
        camera: {
          label: "1200 万像素摄像头",
          body: "超广角摄像头可拍 1200 万像素照片和 3K 视频。按一下拍摄按钮拍照，长按录像。录像时正面的指示灯会亮起，让周围的人知道。",
          alt: "小摄像头镜头的特写",
        },
        ask: {
          label: "问 Meta AI",
          body: "说 “Hey Meta, look and tell me what this is.”，眼镜会看一眼前方，在你耳边回答。Meta AI 能识别和回答的语言会不断变化，我们在交付前逐台检查，并告诉您当天可用的功能。手机需要有流量或 Wi-Fi。",
          alt: "眼镜正面，镜框角上的小灯亮着白光",
        },
        audio: {
          label: "开放式扬声器",
          body: "扬声器就在耳朵上方。音乐、通话和地图 App 的步行导航都能听到，同时还能听见街上的声音和过马路的提示音。",
          alt: "靠近耳朵一端的镜腿下侧，有小小的扬声器开孔",
        },
        control: {
          label: "触控与语音",
          body: "轻点或滑动右侧镜腿的触控板控制音乐和音量，提问时直接说 “Hey Meta”。手机可以一直放在口袋里。",
          alt: "右侧镜腿外侧的触控板和上方的拍摄按钮",
        },
        battery: {
          label: "电池与充电盒",
          body: "充一次电最长可用 8 小时。景点之间把眼镜折好放进充电盒，在包里就能充电。附带 USB-C 数据线。",
          alt: "打开的棕色充电盒里折叠好的眼镜和 USB-C 数据线",
        },
        lenses: {
          label: "透明镜片",
          body: "这副眼镜配透明镜片，不含度数。戴隐形眼镜的话可以直接使用。",
          alt: "眼镜正面，透明镜片映着光",
        },
      },
      "oakley-meta-hstn": {
        design: {
          label: "HSTN 设计",
          body: "适合晴天出游的醒目运动休闲镜框。摄像头、扬声器和电池都藏在镜框里。",
          alt: "正面看的哑光黑运动太阳镜和橙色镜片",
        },
        camera: {
          label: "3K 视频摄像头",
          body: "超广角摄像头可拍 3K 视频和照片。按一下拍摄键拍照，长按录像。拍摄时前方指示灯会亮起，让周围的人知道。",
          alt: "小摄像头镜头的特写",
        },
        ask: {
          label: "问 Meta AI",
          body: "说 “Hey Meta, look and tell me what this is.”，眼镜会看一眼前方，在你耳边回答。Meta AI 能识别和回答的语言会不断变化，我们在交付前逐台检查，并告诉您当天可用的功能。手机需要有流量或 Wi-Fi。",
          alt: "眼镜正面，镜框角上的小灯亮着白光",
        },
        audio: {
          label: "开放式扬声器",
          body: "扬声器就在耳朵上方。音乐、通话和地图 App 的步行导航都能听到，同时还能听见街上的声音和过马路的提示音。",
          alt: "靠近耳朵一端的镜腿下侧，有小小的扬声器开孔",
        },
        control: {
          label: "触控与语音",
          body: "轻点或滑动右侧镜腿的触控板控制音乐和音量，提问时直接说 “Hey Meta”。手机可以一直放在口袋里。",
          alt: "右侧镜腿外侧的触控板和上方的拍摄按钮",
        },
        battery: {
          label: "电池与充电盒",
          body: "配合充电盒可使用一整天。路上把眼镜放进充电盒，在包里就能充电。附带 USB-C 线。",
          alt: "打开的棕色充电盒里折叠好的眼镜和 USB-C 数据线",
        },
        lenses: {
          label: "太阳镜片",
          body: "太阳镜片，部分款式为 PRIZM 镜片。不含度数。戴隐形眼镜的话可以直接使用。",
          alt: "眼镜正面，橙色镀膜镜片映着光",
        },
      },
      "oakley-meta-vanguard": {
        design: {
          label: "Vanguard 设计",
          body: "适合登山和跑步的环绕式运动护目镜，具备 IP67 防水防尘。",
          alt: "正面看的黑色环绕式运动眼镜和蓝色一体式镜片",
        },
        camera: {
          label: "1200 万像素摄像头",
          body: "超广角摄像头可免手持拍摄 1200 万像素照片和视频。拍摄时前方指示灯会亮起，让周围的人知道。",
          alt: "镜框中央小摄像头的特写",
        },
        ask: {
          label: "问 Meta AI",
          body: "说 “Hey Meta, look and tell me what this is.”，眼镜会看一眼前方，在你耳边回答。Meta AI 能识别和回答的语言会不断变化，我们在交付前逐台检查，并告诉您当天可用的功能。手机需要有流量或 Wi-Fi。",
          alt: "眼镜正面，摄像头旁的小灯亮着白光",
        },
        audio: {
          label: "开放式扬声器",
          body: "扬声器就在耳朵上方。音乐、通话和地图 App 的步行导航都能听到，同时还能听见街上的声音和过马路的提示音。",
          alt: "靠近耳朵一端的镜腿下侧，有小小的扬声器开孔",
        },
        control: {
          label: "按键与语音",
          body: "说 “Hey Meta”，或用镜框上的按键控制音乐、音量和拍摄。手机可以一直放在口袋里。",
          alt: "带有按键的右侧镜腿外侧",
        },
        battery: {
          label: "电池与充电盒",
          body: "交付时已充满电。路上把眼镜放进充电盒，在包里就能充电。附带 USB-C 线。",
          alt: "打开的棕色充电盒里折叠好的眼镜和 USB-C 数据线",
        },
        lenses: {
          label: "PRIZM 一体式镜片",
          body: "适合晴天的一体式 PRIZM 镜片，不含度数。戴隐形眼镜的话可以直接使用。",
          alt: "眼镜正面，蓝色一体式镜片映着光",
        },
      },
    },
  },
  specLabels: {
    camera: "摄像头",
    battery: "电池",
    audio: "音频",
    control: "操作",
    lenses: "镜片",
    water: "防水防尘",
    app: "应用",
  },
  catalog: {
    "ray-ban-meta-wayfarer": {
      tagline: "经典款型，选的人最多。",
      bestFor: "日常观光",
      facts: ["电池最长 8 小时", "1200 万像素超广角摄像头", "平光或太阳镜片"],
      specs: {
        camera: "1200 万像素超广角，3K 视频",
        battery: "最长 8 小时，另有充电盒",
        audio: "开放式扬声器，多麦克风阵列",
        control: "“Hey Meta”、触控板、拍摄按钮",
        app: "Meta AI（iOS 和 Android）",
      },
    },
    "ray-ban-meta-skyler": {
      tagline: "更柔和的猫眼镜框，适合脸型较小的人。",
      bestFor: "咖啡馆与城市漫步",
      facts: ["电池最长 8 小时", "1200 万像素超广角摄像头", "平光或太阳镜片"],
      specs: {
        camera: "1200 万像素超广角，3K 视频",
        battery: "最长 8 小时，另有充电盒",
        audio: "开放式扬声器，多麦克风阵列",
        control: "“Hey Meta”、触控板、拍摄按钮",
        app: "Meta AI（iOS 和 Android）",
      },
    },
    "ray-ban-meta-blayzer-optics": {
      tagline: "看起来像普通眼镜的方形光学镜框。",
      bestFor: "博物馆与长时间出行",
      facts: ["电池最长 8 小时", "1200 万像素超广角摄像头", "平光光学镜片"],
      specs: {
        camera: "1200 万像素超广角，3K 视频",
        battery: "最长 8 小时，另有充电盒",
        audio: "开放式扬声器，多麦克风阵列",
        control: "“Hey Meta”、触控板、拍摄按钮",
        app: "Meta AI（iOS 和 Android）",
      },
    },
    "oakley-meta-hstn": {
      tagline: "更醒目的运动休闲镜框，适合晴天出游。",
      bestFor: "汉江与一日游",
      facts: ["3K 视频摄像头", "开放式扬声器", "部分款式配 PRIZM 镜片"],
      specs: {
        camera: "超广角，3K 视频",
        battery: "配合充电盒可全天使用",
        audio: "开放式扬声器",
        lenses: "太阳镜片，部分款式为 PRIZM",
        app: "Meta AI（iOS 和 Android）",
      },
    },
    "oakley-meta-vanguard": {
      tagline: "适合徒步和跑步的环绕式运动护目镜。",
      bestFor: "北汉山徒步与跑步",
      facts: ["IP67 防水防尘", "1200 万像素超广角摄像头", "风噪抑制"],
      specs: {
        camera: "1200 万像素超广角",
        water: "IP67",
        audio: "开放式扬声器，风噪抑制",
        lenses: "PRIZM 护目镜片",
        app: "Meta AI（iOS 和 Android）",
      },
    },
  },
  features: [
    {
      title: "问问眼前是什么。",
      body: "说“Hey Meta, look and tell me what this is”。眼镜通过摄像头快速查看，并在耳边回答。适用于宫殿告示、博物馆说明和店铺招牌。",
    },
    {
      title: "听导航，手机放口袋。",
      body: "手机地图应用的步行导航通过开放式扬声器播放，您可以看街道而不是屏幕。",
    },
    {
      title: "解放双手拍宫殿。",
      body: "按下拍摄按钮拍照，长按录像。镜框上的指示灯会告诉周围的人您正在录制。",
    },
    {
      title: "开放式聆听音乐和通话。",
      body: "扬声器位于耳朵上方。听音乐、打电话的同时，仍能听到过马路的提示音。",
    },
  ],
  modelFaq: [
    {
      title: "需要自带手机吗？",
      body: "需要。眼镜与 iPhone 或 Android 上免费的 Meta AI 应用配对。AI 回答需要手机的流量或 Wi-Fi。",
    },
    {
      title: "可以配近视度数吗？",
      body: "镜框配有平光或太阳镜片，不含度数。戴隐形眼镜即可正常使用。",
    },
  ],
  vanguardFaq: {
    title: "出汗没关系吗？",
    body: "没关系。Vanguard 具有 IP67 防水防尘等级。归还前请用清水冲洗并擦干。",
  },
  pairing: {
    metaTitle: "手机连接指南",
    metaDescription: "四个步骤，把租用的 AI 眼镜连接到手机上的 Meta AI 应用。",
    title: "与手机连接",
    intro: "拿到眼镜后要做的第一件事。共四步，大约 5 分钟。",
    needTitle: "需要准备",
    need: [
      "iPhone 或 Android 手机",
      "Meta 账号（可用 Facebook 或 Instagram 账号创建）",
      "网络连接（移动数据或 Wi-Fi）",
      "已充电的眼镜和充电盒（交付时为满电）",
    ],
    stepsTitle: "四个步骤",
    steps: [
      {
        title: "安装应用并打开蓝牙。",
        body: "在 App Store 或 Google Play 下载 Meta AI 应用，并用 Meta 账号登录。应用免费。请打开手机蓝牙。",
        alt: "打开的充电盒中的眼镜，旁边放着一部手机",
      },
      {
        title: "把眼镜放入充电盒并打开盒盖。",
        body: "把眼镜折好放入充电盒，保持盒盖打开，放在手机旁边。充电盒正面的指示灯闪蓝光，就表示可以连接了。",
        alt: "充电盒正面亮起的蓝色指示灯",
      },
      {
        title: "没有蓝光？按一下背面的按钮。",
        body: "长按充电盒背面的按钮至少 5 秒。指示灯开始闪蓝光后松手即可。",
        alt: "手指按下充电盒背面的按钮",
      },
      {
        title: "在应用中添加眼镜。",
        body: "在 Meta AI 应用中选择添加设备，大约 10 秒内眼镜会出现在列表中。选中眼镜并按屏幕提示操作。完成后戴上眼镜说一声“Hey Meta”，听到回答就说明已连接。",
        alt: "显示对勾的手机，以及放在充电盒旁的眼镜",
      },
    ],
    helpTitle: "遇到问题时",
    help: [
      {
        q: "应用列表里没有出现眼镜。",
        a: "请确认眼镜已放好在充电盒内，并且手机蓝牙已打开。然后再次长按充电盒背面的按钮至少 5 秒。如果充电盒指示灯完全不亮，请用随附的数据线给充电盒充电。",
      },
      {
        q: "应用要求恢复出厂设置。",
        a: "眼镜同一时间只能连接一个 Meta 账号。我们在交付前会重置每一副眼镜，如果仍出现此提示，请按屏幕指示重置后再次连接。如有困难，请发邮件到下方地址。",
      },
      {
        q: "连接需要多长时间？",
        a: "通常 5 分钟内完成。首次连接时如果眼镜同时进行更新，可能会更久，期间请把眼镜放在充电盒里。",
      },
      {
        q: "在韩国能用 Meta AI 吗？",
        a: "相机、音乐和通话在连接后即可使用。Meta AI 的语音回答和支持语言由 Meta 决定，可能会变化，因此我们会在交付时告诉您当天可用的功能。",
      },
    ],
    returnTitle: "归还之前",
    contact: "仍然无法解决？请发邮件给我们。",
    cta: "预订眼镜",
    detailLink: "图文连接指南",
  },
  guide: [
    {
      title: "检查电量。",
      body: "打开眼镜盒，充满电时正面指示灯显示绿色。交付时均为满电。",
    },
    {
      title: "安装 Meta AI 应用。",
      body: "从 App Store 或 Google Play 下载 Meta AI，并用 Meta 账号登录。完全免费。",
    },
    {
      title: "配对眼镜。",
      body: "在应用中点击“添加设备”。将眼镜放在打开的眼镜盒里靠近手机，按提示操作，大约五分钟。",
    },
    {
      title: "学会三种操作。",
      body: "说“Hey Meta”提问。轻点或滑动右侧镜腿的触控板控制音乐和音量。按拍摄按钮拍照。",
    },
    {
      title: "询问招牌或菜单。",
      body: "看着它说“Hey Meta, look and translate this”。语言支持由 Meta 提供并会变化，我们在交付前逐台测试。",
    },
    {
      title: "收听步行导航。",
      body: "在手机上用 Naver 地图或 Google 地图开始步行导航，语音会通过眼镜扬声器播放，语言取决于应用设置。",
    },
  ],
  etiquette: [
    {
      title: "拍人前先征得同意。",
      body: "在韩国，未经同意拍摄他人可能违法。拍摄指示灯有它的用意，请勿遮挡。",
    },
    {
      title: "宫殿和地铁里。",
      body: "宫殿院内可以拍照，但部分建筑和展览禁止拍摄。在地铁上周围有乘客时请关闭摄像头。",
    },
    {
      title: "让电池更持久。",
      body: "午餐时把眼镜放回盒子。在盒子里充电十五分钟，可以再用好几个小时。",
    },
  ],
  returnChecklist: [
    "在 Meta AI 应用中备份照片和视频。",
    "从 Meta AI 应用中移除眼镜。",
    "把眼镜放进充电盒。",
    "把数据线和盒子放在一起。",
  ],
  pickup: {
    "icn-t1": {
      name: "仁川国际机场 第 1 航站楼",
      detail: "确切会合地点会随确认信息发送",
    },
    "icn-t2": {
      name: "仁川国际机场 第 2 航站楼",
      detail: "确切会合地点会随确认信息发送",
    },
  },
  book: {
    metaTitle: "预订眼镜",
    title: "预订眼镜",
    signedInAs: "已用 {email} 登录。",
    yourAccount: "您的账号",
    notOpenTitle: "即将开放预订",
    notOpenBody:
      "我们正在准备第一批眼镜。在此之前，您可以了解全部五款和取货方式。",
    seeGlasses: "查看眼镜",
    glasses: "眼镜",
    dates: "日期",
    pickupDate: "取货日期",
    returnDate: "归还日期",
    datesHint:
      "取货日和归还日都计算在内。最长 {max} 天。请在归还日当天结束前归还。",
    pickup: "取货",
    pickupTime: "取货时间",
    details: "您的信息",
    name: "取货人姓名",
    contactBy: "联系方式",
    contactValue: "电话、邮箱或 ID",
    contactHint: "电话号码请加国家代码，例如 +86 138 0013 8000。",
    consent: "我同意 NukeGlass 使用我的姓名和联系方式安排本次租赁。",
    nothingCharged: "现在不收取任何费用。",
    nothingChargedBody:
      "这是一个预订申请。我们通常会在一天内通过消息确认，并告知付款方式和时间。",
    fixOne: "请修改下方 1 处内容。",
    fixMany: "请修改下方 {n} 处内容。",
    totalHint: "选择日期后显示总价。",
    discount: "长租减 {pct}%",
    day: "{n} 天",
    days: "{n} 天",
    send: "提交申请",
    sending: "正在提交…",
    channels: {
      whatsapp: "WhatsApp",
      email: "电子邮件",
      kakaotalk: "KakaoTalk",
      line: "LINE",
      phone: "电话（短信）",
    },
  },
  errors: {
    model: "请选择一款眼镜。",
    invalid_date: "请选择取货日期和归还日期。",
    end_before_start: "归还日期须与取货日期相同或更晚。",
    too_soon: "取货日期须在今天之后至少 {n} 天（首尔时间）。",
    too_far: "最多可提前 {n} 天预订。",
    too_long: "最长租期为 {n} 天。",
    location: "请选择取货地点。",
    slot: "请选择取货时间。",
    name: "请输入取货时核对的姓名。",
    channel: "请选择联系方式。",
    contact_email: "请输入邮箱地址，例如 name@example.com。",
    contact_phone: "请输入带国家代码的电话号码，例如 +86 138 0013 8000。",
    contact_id: "请输入您的 ID 或电话号码。",
    consent: "请勾选同意，以便我们就本次预订与您联系。",
    sold_out: "这款眼镜在所选日期已订满。请换个日期或其他款式。",
    too_many_requests:
      "您已有两个待确认的申请。请取消其中一个，或等待我们确认。",
    not_authenticated: "登录已过期，请重新登录。",
    not_open: "预订尚未开放。",
    generic: "预订未能保存，请稍后再试。",
  },
  login: {
    metaTitle: "登录",
    title: "登录以预订和查看预订",
    body: "账号仅用于集中管理您的预订，无需记住密码。",
    notOpen: "登录将随预订一同开放。在此之前，您可以浏览全部五款眼镜。",
    failed: "登录未完成，请重试。",
    opening: "正在打开登录…",
    unreachable: "无法打开登录页面。请检查网络后重试。",
    providers: {
      google: "使用 Google 继续",
      apple: "使用 Apple 继续",
      kakao: "使用 Kakao 继续",
    },
  },
  policy: {
    metaTitle: "价格与租赁条款",
    title: "价格与租赁条款",
    draft: "条款草案。开放前可能调整，以确认时发送给您的版本为准。",
    items: [
      {
        title: "价格",
        body: "按天计费，取货日和归还日都计算在内。租 4–6 天享 9 折，7 天及以上享 8 折。",
      },
      {
        title: "押金",
        body: "取货时，根据款式在您的信用卡上预授权 $200–$300。归还检查后立即解除。银行显示可能需要几个工作日。我们从不扣留您的护照。",
      },
      { title: "正常磨损", body: "正常使用造成的细小划痕没关系，无需付费。" },
      {
        title: "损坏",
        body: "轻微损坏统一收取 $40–$50。需要维修时按维修费用收取，上限根据款式为 $250–$350。",
      },
      {
        title: "丢失或被盗",
        body: "眼镜丢失、被盗或无法修复时，根据款式收取 $400–$520。充电盒丢失 $80–$90，数据线丢失 $10。",
      },
      {
        title: "故意或严重过失",
        body: "故意损坏，或因拆卸、改装、戴着游泳造成的损坏，不适用上述上限。",
      },
      {
        title: "取消",
        body: "确认前免费取消。确认后，取货前 72 小时以上全额退款，24 小时以上退款 50%，之后不予退款。",
      },
      {
        title: "航班问题",
        body: "如果航班取消或延误，请发送证明，我们将全额退款或为您改期。",
      },
      {
        title: "未到场",
        body: "如果在取货时间后 2 小时内未到场且未联系我们，预订将被取消且不予退款。",
      },
      {
        title: "延迟归还",
        body: "每延迟一天收取日租金的 1.5 倍。如果 72 小时内无法联系到您，将按丢失处理。",
      },
      {
        title: "未归还即离境",
        body: "请在 14 天内自费将眼镜寄回。否则将收取丢失费用。",
      },
    ],
    link: "价格与租赁条款",
  },
  bookings: {
    metaTitle: "我的预订",
    title: "我的预订",
    signOut: "退出登录",
    notOpen: "即将开放预订。",
    newCode: "申请已提交。您的预订编号是",
    cancelFailed: "无法取消该申请，可能已经确认。请联系我们。",
    loadFailed: "无法加载您的预订，请刷新页面。",
    empty: "还没有预订。",
    choose: "选择眼镜",
    code: "预订编号",
    status: {
      requested: "已收到申请。我们会通过消息确认。",
      confirmed: "已确认，可以取货。",
      picked_up: "使用中，祝您在首尔玩得开心。",
      returned: "已归还，谢谢。",
      cancelled: "已取消。",
    },
    glasses: "眼镜",
    pickup: "取货（KST）",
    returnBy: "归还截止（KST）",
    endOfDay: "当天结束前",
    where: "地点",
    total: "合计 ${total}",
    cancelSummary: "取消此申请",
    cancelFree: "尚未收取任何费用，取消申请免费。",
    cancelYes: "确定取消 {code}",
    earlier: "过往预订",
    returned: "已归还",
    cancelled: "已取消",
    colCode: "编号",
    colDates: "日期",
    colStatus: "状态",
  },
};

export default zhCn;
