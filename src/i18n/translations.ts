export type Lang = 'zh-cn' | 'zh-tw' | 'en';

export const LANG_META: Record<
  Lang,
  { htmlLang: string; hreflang: string; label: string; shortLabel: string; prefix: string; dateLocale: string }
> = {
  'zh-cn': {
    htmlLang: 'zh-CN',
    hreflang: 'zh-Hans',
    label: '简体中文',
    shortLabel: '简',
    prefix: '',
    dateLocale: 'zh-CN',
  },
  'zh-tw': {
    htmlLang: 'zh-Hant',
    hreflang: 'zh-Hant',
    label: '繁體中文',
    shortLabel: '繁',
    prefix: '/zh-tw',
    dateLocale: 'zh-TW',
  },
  en: {
    htmlLang: 'en',
    hreflang: 'en',
    label: 'English',
    shortLabel: 'EN',
    prefix: '/en',
    dateLocale: 'en-US',
  },
};

export function localePath(lang: Lang, subPath: string): string {
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  const prefix = LANG_META[lang].prefix;
  if (clean === '/') return prefix || '/';
  return `${prefix}${clean}`;
}

export function stripLocalePrefix(pathname: string): string {
  if (pathname === '/zh-tw' || pathname === '/zh-tw/') return '/';
  if (pathname.startsWith('/zh-tw/')) return pathname.slice('/zh-tw'.length);
  if (pathname === '/en' || pathname === '/en/') return '/';
  if (pathname.startsWith('/en/')) return pathname.slice('/en'.length);
  return pathname || '/';
}

export interface SiteDictionary {
  siteName: string;
  siteSub: string;
  siteTagline: string;
  defaultDesc: string;
  mottoLatin: string;
  mottoTranslation: string;
  skipToContent: string;
  menuLabel: string;
  nav: {
    home: string;
    faith: string;
    prayers: string;
    liturgy: string;
    articles: string;
    contact: string;
  };
  footer: {
    about: string;
    amdg: string;
    exploreTitle: string;
    resourcesTitle: string;
    resources: { label: string; href: string }[];
    copyright: string;
    peace: string;
  };
  home: {
    eyebrow: string;
    heroTitleLine1: string;
    heroTitleLine2: string;
    heroLead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    gospelLabel: string;
    gospelQuote: string;
    gospelCite: string;
    gospelLink: string;
    journeyEyebrow: string;
    journeyTitle: string;
    journeyDesc: string;
    journeys: { icon: string; badge: string; title: string; desc: string; subPath: string; cta: string }[];
    pillarsEyebrow: string;
    pillarsTitle: string;
    pillarsDesc: string;
    pillars: { icon: string; title: string; desc: string; subPath: string; cta: string }[];
    articlesEyebrow: string;
    articlesTitle: string;
    articlesDesc: string;
    readMore: string;
    allArticlesCta: string;
    saintsEyebrow: string;
    saintsTitle: string;
    saintsDesc: string;
    feastPrefix: string;
    moreSaintsCta: string;
    inviteEyebrow: string;
    inviteTitle: string;
    inviteDesc: string;
    inviteCta: string;
  };
  faith: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    bannerTitle: string;
    bannerLead: string;
    coreEyebrow: string;
    coreTitle: string;
    coreDesc: string;
    pillars: { title: string; desc: string }[];
    scriptureQuote: string;
    scriptureCite: string;
    sacramentsEyebrow: string;
    sacramentsTitle: string;
    sacramentsDesc: string;
    sacraments: { group: string; name: string; desc: string }[];
    faqEyebrow: string;
    faqTitle: string;
    faqDesc: string;
    faqs: { q: string; a: string }[];
  };
  prayers: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    bannerTitle: string;
    bannerLead: string;
    basicEyebrow: string;
    basicTitle: string;
    fontSizeLabel: string;
    sizes: { normal: string; large: string; xlarge: string };
    basicPrayers: { title: string; latin: string; text: string }[];
    rosaryEyebrow: string;
    rosaryTitle: string;
    rosaryIntro: string;
    rosaryAutoTipPrefix: string;
    rosaryAutoTipMid: string;
    rosaryAutoTipSuffix: string;
    weekdays: string[];
    stepsTitle: string;
    steps: { label: string; text: string }[];
    versePrefix: string;
    mysteries: {
      id: string;
      name: string;
      days: string;
      dayNums: number[];
      theme: string;
      items: { title: string; verse: string; fruit: string }[];
    }[];
  };
  liturgy: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    bannerTitle: string;
    bannerLead: string;
    dailyEyebrow: string;
    dailyTitle: string;
    dailyDesc: string;
    lectioTitle: string;
    lectioSteps: { label: string; desc: string }[];
    lectioLinkText: string;
    lectioArticleSlug: string;
    resourcesTitle: string;
    resourcesQuote: string;
    resourcesBody: string;
    resourcesLinks: { label: string; href: string }[];
    seasonsEyebrow: string;
    seasonsTitle: string;
    seasonsDesc: string;
    seasons: { name: string; colorName: string; colorHex: string; period: string; desc: string }[];
    saintsEyebrow: string;
    saintsTitle: string;
    saintsDesc: string;
    feastPrefix: string;
    patronPrefix: string;
  };
  articles: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    bannerTitle: string;
    bannerLead: string;
    allCategory: string;
    readMore: string;
    authorPrefix: string;
    backToList: string;
    contactCta: string;
    emptyNote: string;
  };
  contact: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    bannerTitle: string;
    bannerLead: string;
    rciaEyebrow: string;
    rciaTitle: string;
    rciaDesc: string;
    rciaSteps: { step: string; desc: string }[];
    tipsEyebrow: string;
    tipsTitle: string;
    tips: { label: string; text: string }[];
    contactEyebrow: string;
    contactTitle: string;
    contactDesc: string;
    emailLabel: string;
    websiteLabel: string;
    parishLabel: string;
    parishHint: string;
    orthodoxLabel: string;
    orthodoxText: string;
  };
}

export const DICTIONARY: Record<Lang, SiteDictionary> = {
  'zh-cn': {
    siteName: '真光福传',
    siteSub: 'Lux Vera · Catholica',
    siteTagline: '天主教信仰、圣言与灵修',
    defaultDesc: '真光福传（Lux Vera）—— 面向华语与英语读者的天主教信仰入门、诚恳问答、祈祷经文、圣言默想与圣人芳表。',
    mottoLatin: 'IN LUMINE TUO VIDEBIMUS LUMEN',
    mottoTranslation: '在你的光中，我们必看见光明（咏 36:10）',
    skipToContent: '跳至正文内容',
    menuLabel: '菜单',
    nav: {
      home: '首页',
      faith: '认识信仰',
      prayers: '祈祷经文',
      liturgy: '圣言与圣人',
      articles: '福传专栏',
      contact: '慕道联系',
    },
    footer: {
      about: '效法普世教会两千年传承，以真、善、美宣讲耶稣基督的福音，陪伴慕道友与教友在圣言、礼仪与祈祷中认识天主。',
      amdg: 'Ad Majorem Dei Gloriam · 愈显主荣',
      exploreTitle: '信仰导览',
      resourcesTitle: '权威教会资源',
      resources: [
        { label: '圣座官方网站（中文）', href: 'https://www.vatican.va/chinese/' },
        { label: '梵蒂冈新闻网（中文）', href: 'https://www.vaticannews.va/zh.html' },
        { label: '《天主教教理》在线阅读', href: 'https://www.vatican.va/chinese/ccc/index_zh.htm' },
      ],
      copyright: '真光福传（173682.xyz）· 保留所有权利',
      peace: '非营利福传站点 · 愿主平安常与你同在',
    },
    home: {
      eyebrow: '✠ LUX VERA · 真、善、美中的天主教信仰',
      heroTitleLine1: '我是世界的光；',
      heroTitleLine2: '跟随我的，决不在黑暗中行走',
      heroLead:
        '欢迎来到真光福传（Lux Vera）。两千年来，天主教会在真理的探索、圣礼的庄严与仁爱的见证中，向每一个渴望意义与平安的心灵敞开大门。无论你正带着疑问初识信仰，还是盼望重拾每日祈祷的节奏，愿你在此与基督相遇。',
      ctaPrimary: '认识天主教信仰',
      ctaSecondary: '今日经文与玫瑰经',
      gospelLabel: '今日福音默想 · VERBUM DEI',
      gospelQuote:
        '「凡劳苦和负重担的，你们都到我跟前来，我要使你们安息。你们背起我的轭，跟我学罢！因为我是良善心谦的：这样你们必要找得你们灵魂的安息。」',
      gospelCite: '——《玛窦福音》11:28–29',
      gospelLink: '学习圣言诵读（Lectio Divina）→',
      journeyEyebrow: '无论你正处于人生的哪一站',
      journeyTitle: '从这里开始你的信仰旅程',
      journeyDesc: '借鉴普世天主教福传传统，按你当下的需要为你指引最清晰的起点。',
      journeys: [
        {
          icon: '✦',
          badge: '初识与慕道',
          title: '对天主教充满好奇？',
          desc: '不讲晦涩术语，坦诚解答天主教与新教区别、圣母敬礼、科学与信仰及七件圣事。',
          subPath: '/faith',
          cta: '阅读信仰入门与问答',
        },
        {
          icon: '❦',
          badge: '日常祈祷',
          title: '渴望心灵的片刻安息？',
          desc: '收录标准中文经文与按星期自动提示的玫瑰经二十端奥迹，陪伴你在忙碌中静心祈祷。',
          subPath: '/prayers',
          cta: '打开今日祈祷指南',
        },
        {
          icon: '✠',
          badge: '深化与同行',
          title: '希望在教会内扎根成长？',
          desc: '认识礼仪年历四季色彩、历代圣人芳表与深度福传专栏，活出丰盛的基督徒生活。',
          subPath: '/liturgy',
          cta: '进入圣言与圣人专栏',
        },
      ],
      pillarsEyebrow: '四大核心板块',
      pillarsTitle: '在真理、美善与祈祷中认识天主',
      pillarsDesc: '融汇教义清晰度、礼仪传统与现代阅读体验，适合手机与电脑随时静心翻阅。',
      pillars: [
        {
          icon: '✠',
          title: '认识信仰与教义问答',
          desc: '系统阐释天主圣三、道成肉身、七件圣事及常见疑惑，展现信仰与理性的和谐。',
          subPath: '/faith',
          cta: '探索核心教义',
        },
        {
          icon: '❦',
          title: '常用经文与玫瑰经',
          desc: '提供天主经、圣母经、宗徒信经与完整玫瑰经默想步骤，支持大字号护眼阅读。',
          subPath: '/prayers',
          cta: '开始今日祈祷',
        },
        {
          icon: '✦',
          title: '每日圣言与诸圣传记',
          desc: '学习古老隐修传统的圣言诵读法，读懂教会礼仪年历，走近圣奥斯定与圣女小德兰。',
          subPath: '/liturgy',
          cta: '阅读圣言与圣人',
        },
        {
          icon: '✎',
          title: '福传文章专栏',
          desc: '围绕弥撒礼仪、教会历史、现代心灵困惑与灵修实践持续更新深度文章。',
          subPath: '/articles',
          cta: '浏览全部文章',
        },
      ],
      articlesEyebrow: '福传专栏',
      articlesTitle: '精选信仰与灵修文章',
      articlesDesc: '以平和、诚恳、忠于教会训导的笔触，回应当代人的心灵追寻。',
      readMore: '阅读全文 →',
      allArticlesCta: '查看全部专栏文章',
      saintsEyebrow: '诸圣相通',
      saintsTitle: '跨越千年的生命见证',
      saintsDesc: '圣人并非生来完美，而是让天主的恩宠照进生命裂缝的平凡人。',
      feastPrefix: '瞻礼日：',
      moreSaintsCta: '阅读更多圣人传记与礼仪年历',
      inviteEyebrow: '你们来看看吧 · 若 1:39',
      inviteTitle: '想进一步了解天主教，或第一次走进教堂？',
      inviteDesc: '我们为你准备了无压力的成人慕道（RCIA）入门指引与首次参礼小贴士，也欢迎来信交流疑问或委托代祷。',
      inviteCta: '查看慕道与联系指引',
    },
    faith: {
      pageTitle: '认识信仰',
      pageDesc: '天主教核心信理、七件圣事与常见信仰问题诚恳解答。',
      eyebrow: 'FIDES ET RATIO · 信仰与理性',
      bannerTitle: '认识天主教信仰',
      bannerLead:
        '天主教不是一套冰冷的规条，而是人与造物主天主之间爱的相遇——以理性追寻真理，在圣事中领受恩宠，在仁爱中见证基督。',
      coreEyebrow: '核心信理',
      coreTitle: '天主教信仰的三大基石',
      coreDesc: '两千年来，普世教会以简明而深邃的《信经》宣认以下不可动摇的核心真理。',
      pillars: [
        {
          title: '一、唯一的天主圣三',
          desc: '我们相信宇宙万物有一位全能、全善的创造者。唯一的天主内有三个位格——圣父、圣子、圣神，三位一体，在本质上完全合一，彼此之间是永恒圆融的爱。',
        },
        {
          title: '二、道成肉身与十字架救赎',
          desc: '天主如此爱世人，竟派遣唯一圣子耶稣基督降生成人。他宣讲天国福音，甘愿在十字架上受难流血，并于第三日荣耀复活，战胜罪恶与死亡，为我们开启永生之门。',
        },
        {
          title: '三、至一至圣至公的教会',
          desc: '基督将教会建立在以圣伯多禄为首的宗徒磐石上，并派遣圣神常驻其中。教会借着宣讲圣言、施行圣事与实践爱德，跨越两千年时空将救恩带给每一代人。',
        },
      ],
      scriptureQuote: '「天主竟这样爱了世界，甚至赐下了自己的独生子，使凡信他的人不至丧亡，反而获得永生。」',
      scriptureCite: '——《若望福音》3:16',
      sacramentsEyebrow: '恩宠的有形标记',
      sacramentsTitle: '天主教的七件圣事',
      sacramentsDesc: '圣事是基督亲自建立、托付给教会的有形礼仪，借此在人生的每个重要阶段将天主无形的恩宠赐予信友。',
      sacraments: [
        { group: '入门圣事', name: '圣洗圣事（Baptism）', desc: '基督徒生活的门户。借着水与圣神，我们从原罪中获得释放，重生为天主的儿女，加入基督的奥体——教会。' },
        { group: '入门圣事', name: '坚振圣事（Confirmation）', desc: '满全洗礼的恩宠，领受圣神的丰沛沛恩，使教友更坚固地与教会结合，勇于在生活中为基督作证。' },
        { group: '入门圣事', name: '圣体圣事（Eucharist）', desc: '整个基督徒生活的泉源与高峰。在弥撒中，麦面饼与葡萄酒转化为基督真实的圣体圣血，滋养信友的灵性生命。' },
        { group: '治疗圣事', name: '和好圣事（Reconciliation）', desc: '又称告解圣事。领洗后若因软弱跌倒犯罪，可借着真诚痛悔与向司铎告明，领受天主慈悲的宽恕与平安。' },
        { group: '治疗圣事', name: '病人傅油圣事（Anointing of the Sick）', desc: '当信友身患重病或年迈体弱时，教会为其傅圣油祈祷，赐予心灵力量、平安，并在合乎主旨时助其康复。' },
        { group: '服务共融圣事', name: '圣秩圣事（Holy Orders）', desc: '延续基督托付给宗徒的牧职，分为主教、司铎（神父）与执事三级，为天主子民宣讲圣道与施行圣事。' },
        { group: '服务共融圣事', name: '婚配圣事（Matrimony）', desc: '一男一女在天主前缔结终身不渝、彼此忠贞且向生命敞开的爱情盟约，成为「家庭教会」的基石。' },
      ],
      faqEyebrow: '诚恳提问，清晰解答',
      faqTitle: '初识天主教常有的五个问题',
      faqDesc: '参考护教与教理传统，直接回应大众最常关心的疑问（点击即可展开）。',
      faqs: [
        {
          q: '天主教和基督教（新教）是什么关系？',
          a: '广义的基督宗教（Christianity）包含天主教、东正教与十六世纪宗教改革后兴起的基督新教（中文日常常简称为「基督教」）。三者同信唯一的天主（上帝）、圣三奥迹与耶稣基督的救赎；天主教完整承袭了自宗徒圣伯多禄以来两千年不间断的宗徒传承、七件圣事、普世共融，以及圣经与圣传相辅相成的启示宝库。',
        },
        {
          q: '天主教徒是「拜圣母」或「拜偶像」吗？',
          a: '不是。天主教在教义上严格区分「朝拜（Latria）」与「敬礼（Dulia）」。唯有造物主天主配受朝拜；圣母玛利亚与历代圣人是受造物，我们尊敬圣母是因为天主拣选她成为耶稣的母亲，并请她在天主台前为我们转祷，正如我们在世上也会请亲友代祷一样。圣像与十字架如同挚爱亲人的相片，帮助心灵凝神祈祷，而非被当作神明本身。',
        },
        {
          q: '信仰天主教和现代科学冲突吗？',
          a: '不冲突。天主教坚信真理同出于一位造物主，「信仰与理性犹如两翼，使人类精神得以飞翔而默观真理」（圣若望保禄二世）。现代遗传学之父孟德尔神父、提出「宇宙大爆炸理论」的勒梅特神父等杰出科学家，都是虔诚的天主教神职人员。',
        },
        {
          q: '我还不是教友，可以走进天主教堂吗？',
          a: '非常欢迎！天主教堂在开放时间内向所有人敞开。无论你想安静坐一会儿，还是旁听主日弥撒，都可以自由入座。只需保持轻声安静、尊重礼仪；在「领圣体」环节留座静默祈祷即可。',
        },
        {
          q: '如果我想深入学习并领洗成为天主教徒，该怎么做？',
          a: '成年人通常通过参加本地堂区的「慕道班（RCIA）」认识信仰。慕道期一般为半年至一年左右，期间你可以自由提问、阅读《圣经》与《天主教教理》、体验团体生活，没有任何强迫。确认自己的信仰意愿后，通常在每年复活节守夜礼中领受洗礼。',
        },
      ],
    },
    prayers: {
      pageTitle: '祈祷经文',
      pageDesc: '天主教常用祈祷经文（天主经、圣母经、宗徒信经）与玫瑰经二十端奥迹完整指南。',
      eyebrow: 'ORA ET LABORA · 祈祷与劳作',
      bannerTitle: '常用经文与玫瑰经指南',
      bannerLead: '「祈祷是举心向往天主，或向天主求合宜的恩惠。」——圣若望·达玛森。愿这些代代相传的经文，成为你与主亲近的桥梁。',
      basicEyebrow: '每日基本经文',
      basicTitle: '天主教常用祈祷经文',
      fontSizeLabel: '阅读字号：',
      sizes: { normal: '标准', large: '大号', xlarge: '特大' },
      basicPrayers: [
        { title: '十字圣号经', latin: 'Signum Crucis', text: '因父、及子、及圣神之名。阿们。' },
        {
          title: '天主经（主祷文）',
          latin: 'Pater Noster',
          text: '我们的天父，愿你的名受显扬；愿你的国来临；愿你的旨意奉行在人间，如同在天上。求你今天赏给我们日用的食粮；求你宽恕我们的罪过，如同我们宽恕别人一样；不要让我们陷于诱惑；但救我们免于凶恶。阿们。',
        },
        {
          title: '圣母经',
          latin: 'Ave Maria',
          text: '万福玛利亚，你充满圣宠，主与你同在。你在妇女中受赞颂，你的亲子耶稣同受赞颂。天主圣母玛利亚，求你现在和我们临终时，为我们罪人祈求天主。阿们。',
        },
        {
          title: '圣三光荣颂',
          latin: 'Gloria Patri',
          text: '愿光荣归于父、及子、及圣神。起初如何，今日亦然，直到永远。阿们。',
        },
        {
          title: '宗徒信经',
          latin: 'Symbolum Apostolorum',
          text: '我信全能的天主父，天地万物的创造者。我信父的唯一子，我们的主耶稣基督。他因圣神降孕，由童贞玛利亚诞生。他在比拉多执政时蒙难，被钉在十字架上，死而安葬。他下降阴府，第三日自死者中复活。他升了天，坐在全能天主父的右边。他要从天降来，审判生者死者。我信圣神。我信圣而公教会，诸圣的相通。我信罪过的赦免。我信肉身的复活。我信永恒的生命。阿们。',
        },
        {
          title: '法蒂玛祈祷文（每端玫瑰经后）',
          latin: 'Oratio Fatimae',
          text: '吾主耶稣，请宽恕我们的罪过，助我们免陷地狱永火，求你把众人的灵魂，特别是那些最需要你怜悯的灵魂，领到天国里去。',
        },
      ],
      rosaryEyebrow: 'ROSARIUM · 玫瑰经默想',
      rosaryTitle: '玫瑰经祈祷完整指南',
      rosaryIntro: '按天主教传统，每周各日默想不同奥迹；点击下方按钮可自由切换四组奥迹。',
      rosaryAutoTipPrefix: '今天是',
      rosaryAutoTipMid: '，已为你自动选中今日传统默想的「',
      rosaryAutoTipSuffix: '」。你也可以点击下方自由切换。',
      weekdays: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
      stepsTitle: '诵念基本步骤',
      steps: [
        { label: '开始：', text: '手握十字架划十字圣号 → 《宗徒信经》1 遍 → 《天主经》1 遍 → 《圣母经》3 遍（求信、望、爱三德）→ 《圣三光荣颂》1 遍。' },
        { label: '默想五端奥迹：', text: '每一端先宣读奥迹名称与福音场景 → 《天主经》1 遍 → 缓声诵念《圣母经》10 遍并默想基督事迹 → 《圣三光荣颂》1 遍 → 《法蒂玛祈祷文》1 遍。' },
        { label: '结束：', text: '五端完毕后，可加念《又圣母经》或向天主献上今日祈祷意向，以十字圣号结束。' },
      ],
      versePrefix: '参考福音：',
      mysteries: [
        {
          id: 'joyful',
          name: '欢喜五端',
          days: '星期一、星期六',
          dayNums: [1, 6],
          theme: '默想救主降生成人与圣家谦卑顺服的奥迹',
          items: [
            { title: '第一端：圣母领报', verse: '路 1:26–38', fruit: '灵修果实：谦逊与承行主旨' },
            { title: '第二端：圣母往见表姐依撒伯尔', verse: '路 1:39–56', fruit: '灵修果实：爱德与喜乐服务' },
            { title: '第三端：耶稣诞生于白冷', verse: '路 2:1–20', fruit: '灵修果实：神贫与简朴之心' },
            { title: '第四端：圣母献耶稣于圣殿', verse: '路 2:22–38', fruit: '灵修果实：服从与全心奉献' },
            { title: '第五端：耶稣十二龄讲道', verse: '路 2:41–52', fruit: '灵修果实：在日常中寻找耶稣' },
          ],
        },
        {
          id: 'luminous',
          name: '光明五端',
          days: '星期四',
          dayNums: [4],
          theme: '默想耶稣公开传教、显露天国真光的奥迹',
          items: [
            { title: '第一端：耶稣约旦河受洗', verse: '玛 3:13–17', fruit: '灵修果实：向圣神敞开心门' },
            { title: '第二端：加纳婚宴变水为酒', verse: '若 2:1–11', fruit: '灵修果实：借圣母信赖耶稣' },
            { title: '第三端：耶稣宣讲天国福音并劝人悔改', verse: '谷 1:14–15', fruit: '灵修果实：真心悔改与皈依' },
            { title: '第四端：大博尔山显圣容', verse: '玛 17:1–8', fruit: '灵修果实：渴望成圣与倾听圣子' },
            { title: '第五端：耶稣建立圣体圣事', verse: '路 22:14–20', fruit: '灵修果实：敬爱并勤领圣体' },
          ],
        },
        {
          id: 'sorrowful',
          name: '痛苦五端',
          days: '星期二、星期五',
          dayNums: [2, 5],
          theme: '默想耶稣为救赎世人甘愿受苦受难的深情大爱',
          items: [
            { title: '第一端：耶稣山园祈祷流血汗', verse: '路 22:39–46', fruit: '灵修果实：痛悔己罪与顺服父旨' },
            { title: '第二端：耶稣受鞭打之苦', verse: '若 19:1', fruit: '灵修果实：克制私欲与心灵纯洁' },
            { title: '第三端：耶稣受茨冠之辱', verse: '玛 27:27–31', fruit: '灵修果实：克服骄傲与世俗虚荣' },
            { title: '第四端：耶稣背负十字架上加尔瓦略山', verse: '若 19:17', fruit: '灵修果实：忍耐背起每日的十字架' },
            { title: '第五端：耶稣被钉十字架上死', verse: '路 23:33–46', fruit: '灵修果实：宽恕仇敌与舍己之爱' },
          ],
        },
        {
          id: 'glorious',
          name: '荣福五端',
          days: '星期三、星期日（主日）',
          dayNums: [0, 3],
          theme: '默想耶稣战胜死亡、圣神降临与天国永生的希望',
          items: [
            { title: '第一端：耶稣光荣复活', verse: '路 24:1–12', fruit: '灵修果实：坚固信德与复活喜乐' },
            { title: '第二端：耶稣升天', verse: '宗 1:6–11', fruit: '灵修果实：怀抱望德、向往天乡' },
            { title: '第三端：圣神降临', verse: '宗 2:1–13', fruit: '灵修果实：热心福传与领受圣神七恩' },
            { title: '第四端：圣母蒙召升天', verse: '默 12:1', fruit: '灵修果实：祈求善终之恩' },
            { title: '第五端：天主光荣圣母为天地母皇', verse: '默 12:1–5', fruit: '灵修果实：信赖圣母的慈爱转祷' },
          ],
        },
      ],
    },
    liturgy: {
      pageTitle: '圣言与圣人',
      pageDesc: '天主教每日圣言默想指引、礼仪年历季节色彩与历代圣人传记。',
      eyebrow: 'ANNUS LITURGICUS · 圣言、礼仪与圣人',
      bannerTitle: '每日读经、礼仪年历与圣人故事',
      bannerLead: '教会在周而复始的礼仪年中，带领我们借着《圣经》圣言与诸圣芳表，把每一天都转化为与主同行的朝圣之路。',
      dailyEyebrow: '每日圣言',
      dailyTitle: '与普世教会一同聆听每日圣经',
      dailyDesc: '全球天主教会每天共享统一的弥撒读经安排，让世界各地的信友在同一天默想同一段天主圣言。',
      lectioTitle: '圣言诵读四步法（Lectio Divina）',
      lectioSteps: [
        { label: '诵读（Lectio）', desc: '安静缓慢地读一遍当日福音，留意轻轻触动内心的词句。' },
        { label: '默想（Meditatio）', desc: '问自己：「主今天透过这句话想向我传递什么平安或提醒？」' },
        { label: '祈祷（Oratio）', desc: '以感恩、赞美或坦诚的祈求回应天主。' },
        { label: '默观（Contemplatio）', desc: '放下言语与忧虑，在天主的慈爱注视中静静安息。' },
      ],
      lectioLinkText: '阅读完整圣言诵读指南 →',
      lectioArticleSlug: 'lectio-divina-guide',
      resourcesTitle: '权威每日弥撒读经入口',
      resourcesQuote: '「你的话是我步履前的灵灯，是我路途上的光明。」（咏 119:105）',
      resourcesBody: '为确保每日弥撒经文与思高圣经译本准确无误，推荐配合以下权威天主教资源收听或阅读当日完整读经：',
      resourcesLinks: [
        { label: '梵蒂冈新闻网 · 每日圣言与教宗默想 ↗', href: 'https://www.vaticannews.va/zh/word-of-the-day.html' },
        { label: '圣座官方网站（中文文献与教理）↗', href: 'https://www.vatican.va/chinese/' },
      ],
      seasonsEyebrow: '礼仪年历',
      seasonsTitle: '认识教会的礼仪季节与圣衣色彩',
      seasonsDesc: '走进教堂时，你可以通过祭台布和神父祭披的颜色，一眼辨认教会正处于哪一个礼仪季节。',
      seasons: [
        { name: '将临期（Advent）', colorName: '礼仪色：紫色', colorHex: '#5B327A', period: '圣诞节前四个主日', desc: '新礼仪年的开端。教会怀着喜乐的期待与心灵的警醒，准备迎接基督的降生与末世的再来。' },
        { name: '圣诞期（Christmas）', colorName: '礼仪色：白色 / 金色', colorHex: '#C5A059', period: '12月25日至主受洗节', desc: '欢庆天主圣言降生成人、居住在我们中间的奥迹，涵盖圣家节、天主之母节与主显节。' },
        { name: '四旬期（Lent）', colorName: '礼仪色：紫色', colorHex: '#5B327A', period: '圣灰礼仪日至圣周四（40天）', desc: '以祈祷、守斋与施舍回应天主的慈悲，与基督一同走过旷野与苦路，预备迎接复活奥迹。' },
        { name: '复活期（Easter）', colorName: '礼仪色：白色 / 金色', colorHex: '#C5A059', period: '复活节至圣神降临节（50天）', desc: '教会最隆重喜乐的季节，欢呼基督战胜死亡、赐予世人崭新的永生希望。' },
        { name: '常年期（Ordinary Time）', colorName: '礼仪色：绿色', colorHex: '#2E6B47', period: '全年其余 33 或 34 周', desc: '象征生命的成长与希望。在平淡日常中借着连续宣读福音，一步步跟随基督学习爱与服务。' },
        { name: '圣神降临与殉道瞻礼', colorName: '礼仪色：红色', colorHex: '#8E1D26', period: '圣枝主日、圣周五、圣神降临及殉道圣人日', desc: '红色象征圣神的火焰与基督及殉道圣人为真理倾流的鲜血，激励信友勇敢作证。' },
      ],
      saintsEyebrow: '诸圣相通',
      saintsTitle: '历代圣人传记',
      saintsDesc: '他们是教会历史上闪耀的星辰，在不同的时代以各自独特的方式活出了福音的喜乐。',
      feastPrefix: '瞻礼日：',
      patronPrefix: '主保：',
    },
    articles: {
      pageTitle: '福传专栏',
      pageDesc: '真光福传天主教信仰文章、灵修札记、礼仪释义与圣经默想专栏。',
      eyebrow: 'SCRIPTA · 福传文章与灵修分享',
      bannerTitle: '福传专栏',
      bannerLead: '在这里阅读关于天主教教义、礼仪美感、圣经默想与当代信仰生活的深度文章。',
      allCategory: '全部',
      readMore: '阅读全文 →',
      authorPrefix: '作者：',
      backToList: '← 返回福传专栏列表',
      contactCta: '交流疑问或联系慕道',
      emptyNote: '当前语言分类正在持续补充文章，敬请期待。',
    },
    contact: {
      pageTitle: '慕道与联系',
      pageDesc: '了解如何参加天主教慕道班（RCIA）、第一次走进天主教堂的小贴士，以及与真光福传取得联系。',
      eyebrow: 'VENITE ET VIDETE · 你们来看看吧（若 1:39）',
      bannerTitle: '慕道入门与联系方式',
      bannerLead: '如果你渴望更深认识天主教信仰、寻找身边的天主教堂，或希望我们为你和家人的意向献上祈祷，欢迎与我们联络。',
      rciaEyebrow: '慕道指引',
      rciaTitle: '成人慕道班（RCIA）完整流程',
      rciaDesc: '成为天主教徒是一段自由、平和、充满陪伴的信仰旅程。',
      rciaSteps: [
        { step: '第一步 · 初识与慕道', desc: '带着你的好奇与人生疑问走进当地天主教堂，向堂区神父、修女或慕道班负责教友咨询报名。此时没有任何约束或承诺压力。' },
        { step: '第二步 · 慕道培育期', desc: '通常每周一次聚会，通过《圣经》与《天主教教理》系统认识基督生平、教会历史、七件圣事与祈祷生活，并与同行的慕道友交流分享。' },
        { step: '第三步 · 甄选与净炼', desc: '在四旬期期间，已坚定信仰意愿的慕道者经由主教收录，借着祈祷与省察预备心灵，迎接生命的更新。' },
        { step: '第四步 · 领洗入教与释奥期', desc: '通常在复活节守夜礼中领受圣洗、坚振与初领圣体三件入门圣事，正式加入天主教大家庭，并在团体陪伴中持续扎根成长。' },
      ],
      tipsEyebrow: '首次进堂小贴士',
      tipsTitle: '第一次走进天主教堂需要注意什么？',
      tips: [
        { label: '着装得体整洁：', text: '不必过于正式，整洁端庄即可，进入圣堂请将手机调至静音。' },
        { label: '自由入座观礼：', text: '可选择中间或偏后排座位，随着大家起立、坐下或安静聆听即可，无需紧张。' },
        { label: '关于领圣体：', text: '领圣体仅限已领洗的天主教友。未领洗的朋友可以留在座位静默祈祷，或双手交叉贴胸前请神父降福。' },
        { label: '主动打声招呼：', text: '弥撒结束后，通常可以在圣堂门口遇到神父或热心的教友，告诉他们你是第一次来，他们会非常乐意为你介绍慕道班时间。' },
      ],
      contactEyebrow: '联系我们',
      contactTitle: '慕道咨询、投稿与代祷意向',
      contactDesc: '本站由热心教友维护，欢迎一切善意的信仰探讨、文章投稿、勘误建议或代祷请求。',
      emailLabel: '电子邮箱：',
      websiteLabel: '网站地址：',
      parishLabel: '查找当地堂区：',
      parishHint: '可在地图应用搜索「天主教堂」，查看所在城市主教座堂或附近堂区的开放与弥撒时间。',
      orthodoxLabel: '正统信仰声明：',
      orthodoxText: '本站所有内容力求忠实于《圣经》、圣传及《天主教教理》。如发现任何表述疏漏，恳请来信指正，愿一切光荣归于天主。',
    },
  },

  'zh-tw': {
    siteName: '真光福傳',
    siteSub: 'Lux Vera · Catholica',
    siteTagline: '天主教信仰、聖言與靈修',
    defaultDesc: '真光福傳（Lux Vera）—— 面向華語與英語讀者的天主教信仰入門、誠懇問答、祈禱經文、聖言默想與諸聖芳表。',
    mottoLatin: 'IN LUMINE TUO VIDEBIMUS LUMEN',
    mottoTranslation: '在祢的光中，我們必看見光明（詠 36:10）',
    skipToContent: '跳至正文內容',
    menuLabel: '選單',
    nav: {
      home: '首頁',
      faith: '認識信仰',
      prayers: '祈禱經文',
      liturgy: '聖言與聖人',
      articles: '福傳專欄',
      contact: '慕道聯絡',
    },
    footer: {
      about: '效法普世教會兩千年傳承，以真、善、美宣講耶穌基督的福音，陪伴慕道者與教友在聖言、禮儀與祈禱中認識天主。',
      amdg: 'Ad Majorem Dei Gloriam · 愈顯主榮',
      exploreTitle: '信仰導覽',
      resourcesTitle: '權威教會資源',
      resources: [
        { label: '聖座官方網站（中文）', href: 'https://www.vatican.va/chinese/' },
        { label: '梵蒂岡新聞網（繁體中文）', href: 'https://www.vaticannews.va/zht.html' },
        { label: '《天主教教理》線上閱讀', href: 'https://www.vatican.va/chinese/ccc/index_zh.htm' },
      ],
      copyright: '真光福傳（173682.xyz）· 保留所有權利',
      peace: '非營利福傳網站 · 願主平安常與你同在',
    },
    home: {
      eyebrow: '✠ LUX VERA · 真、善、美中的天主教信仰',
      heroTitleLine1: '我是世界的光；',
      heroTitleLine2: '跟隨我的，決不在黑暗中行走',
      heroLead:
        '歡迎來到真光福傳（Lux Vera）。兩千年來，天主教會在真理的追尋、禮儀的莊嚴與愛德的見證中，向每一個渴望意義與平安的心靈敞開大門。無論你正懷著疑問初識信仰，或是盼望重拾每日祈禱的節奏，願你在此與基督相遇。',
      ctaPrimary: '認識天主教信仰',
      ctaSecondary: '今日經文與玫瑰經',
      gospelLabel: '今日福音默想 · VERBUM DEI',
      gospelQuote:
        '「凡勞苦和負重擔的，你們都到我跟前來，我要使你們安息。你們背起我的軛，跟我學罷！因為我是良善心謙的：這樣你們必要找得你們靈魂的安息。」',
      gospelCite: '——《瑪竇福音》11:28–29',
      gospelLink: '學習聖言誦讀（Lectio Divina）→',
      journeyEyebrow: '無論你正處於人生的哪一站',
      journeyTitle: '從這裡開始你的信仰旅程',
      journeyDesc: '借鏡普世天主教福傳傳統，按你當下的需要為你指引最清晰的起點。',
      journeys: [
        {
          icon: '✦',
          badge: '初識與慕道',
          title: '對天主教充滿好奇？',
          desc: '不講艱澀術語，坦誠解答天主教與新教分別、聖母敬禮、科學與信仰及七件聖事。',
          subPath: '/faith',
          cta: '閱讀信仰入門與問答',
        },
        {
          icon: '❦',
          badge: '日常祈禱',
          title: '渴望心靈的片刻安息？',
          desc: '收錄港澳台教會標準繁體經文與按星期自動提示的玫瑰經二十端奧蹟，陪伴你靜心祈禱。',
          subPath: '/prayers',
          cta: '開啟今日祈禱指南',
        },
        {
          icon: '✠',
          badge: '深化與同行',
          title: '希望在教會內紮根成長？',
          desc: '認識禮儀年曆四季色彩、歷代聖人芳表與深度福傳專欄，活出豐盛的基督徒生活。',
          subPath: '/liturgy',
          cta: '進入聖言與聖人專欄',
        },
      ],
      pillarsEyebrow: '四大核心板塊',
      pillarsTitle: '在真理、美善與祈禱中認識天主',
      pillarsDesc: '融匯教義清晰度、禮儀傳統與現代閱讀體驗，適合手機與電腦隨時靜心翻閱。',
      pillars: [
        {
          icon: '✠',
          title: '認識信仰與教義問答',
          desc: '系統闡釋天主聖三、道成肉身、七件聖事及常見疑惑，展現信仰與理性的和諧。',
          subPath: '/faith',
          cta: '探索核心教義',
        },
        {
          icon: '❦',
          title: '常用經文與玫瑰經',
          desc: '提供天主經、聖母經、宗徒信經與完整玫瑰經默想步驟，支援大字號護眼閱讀。',
          subPath: '/prayers',
          cta: '開始今日祈禱',
        },
        {
          icon: '✦',
          title: '每日聖言與諸聖傳記',
          desc: '學習古老隱修傳統的聖言誦讀法，讀懂教會禮儀年曆，走近聖奧斯定與聖女小德蘭。',
          subPath: '/liturgy',
          cta: '閱讀聖言與聖人',
        },
        {
          icon: '✎',
          title: '福傳文章專欄',
          desc: '圍繞彌撒禮儀、教會歷史、當代心靈困惑與靈修實踐持續更新深度文章。',
          subPath: '/articles',
          cta: '瀏覽全部文章',
        },
      ],
      articlesEyebrow: '福傳專欄',
      articlesTitle: '精選信仰與靈修文章',
      articlesDesc: '以平和、誠懇、忠於教會訓導的筆觸，回應當代人的心靈追尋。',
      readMore: '閱讀全文 →',
      allArticlesCta: '查看全部專欄文章',
      saintsEyebrow: '諸聖相通',
      saintsTitle: '跨越千年的生命見證',
      saintsDesc: '聖人並非生來完美，而是讓天主的恩寵照進生命裂縫的平凡人。',
      feastPrefix: '瞻禮日：',
      moreSaintsCta: '閱讀更多聖人傳記與禮儀年曆',
      inviteEyebrow: '你們來看看吧 · 若 1:39',
      inviteTitle: '想進一步了解天主教，或第一次走進教堂？',
      inviteDesc: '我們為你準備了無壓力的成人慕道（RCIA）入門指引與首次參禮小貼士，也歡迎來信交流疑問或委託代禱。',
      inviteCta: '查看慕道與聯絡指引',
    },
    faith: {
      pageTitle: '認識信仰',
      pageDesc: '天主教核心信理、七件聖事與常見信仰問題誠懇解答。',
      eyebrow: 'FIDES ET RATIO · 信仰與理性',
      bannerTitle: '認識天主教信仰',
      bannerLead:
        '天主教不是一套冰冷的規條，而是人與造物主天主之間愛的相遇——以理性追尋真理，在聖事中領受恩寵，在愛德中見證基督。',
      coreEyebrow: '核心信理',
      coreTitle: '天主教信仰的三大基石',
      coreDesc: '兩千年來，普世教會以簡明而深邃的《信經》宣認以下不可動搖的核心真理。',
      pillars: [
        {
          title: '一、唯一的天主聖三',
          desc: '我們相信宇宙萬物有一位全能、全善的創造者。唯一的天主內有三個位格——聖父、聖子、聖神，三位一體，在本質上完全合一，彼此之間是永恆圓融的愛。',
        },
        {
          title: '二、道成肉身與十字架救贖',
          desc: '天主如此愛世人，竟派遣唯一聖子耶穌基督降生成人。祂宣講天國福音，甘願在十字架上受難流血，並於第三日榮耀復活，戰勝罪惡與死亡，為我們開啟永生之門。',
        },
        {
          title: '三、至一至聖至公的教會',
          desc: '基督將教會建立在以聖伯多祿為首的宗徒磐石上，並派遣聖神常駐其中。教會藉著宣講聖言、施行聖事與實踐愛德，跨越兩千年時空將救恩帶給每一代人。',
        },
      ],
      scriptureQuote: '「天主竟這樣愛了世界，甚至賜下了自己的獨生子，使凡信祂的人不至喪亡，反而獲得永生。」',
      scriptureCite: '——《若望福音》3:16',
      sacramentsEyebrow: '恩寵的有形標記',
      sacramentsTitle: '天主教的七件聖事',
      sacramentsDesc: '聖事是基督親自建立、託付給教會的有形禮儀，藉此在人生的每個重要階段將天主無形的恩寵賜予信友。',
      sacraments: [
        { group: '入門聖事', name: '聖洗聖事（Baptism）', desc: '基督徒生活的門戶。藉著水與聖神，我們從原罪中獲得釋放，重生為天主的兒女，加入基督的奧體——教會。' },
        { group: '入門聖事', name: '堅振聖事（Confirmation）', desc: '滿全洗禮的恩寵，領受聖神的豐沛沛恩，使教友更堅固地與教會結合，勇於在生活中為基督作證。' },
        { group: '入門聖事', name: '聖體聖事（Eucharist）', desc: '整個基督徒生活的泉源與高峰。在彌撒中，麥麵餅與葡萄酒轉化為基督真實的聖體聖血，滋養信友的靈性生命。' },
        { group: '治療聖事', name: '和好聖事（Reconciliation）', desc: '又稱修和／告解聖事。領洗後若因軟弱跌倒犯罪，可藉著真誠痛悔與向司鐸告明，領受天主慈悲的寬恕與平安。' },
        { group: '治療聖事', name: '病人傅油聖事（Anointing of the Sick）', desc: '當信友身患重病或年邁體弱時，教會為其傅聖油祈禱，賜予心靈力量、平安，並在合乎主旨時助其康復。' },
        { group: '服務共融聖事', name: '聖秩聖事（Holy Orders）', desc: '延續基督託付給宗徒的牧職，分為主教、司鐸（神父）與執事三級，為天主子民宣講聖道與施行聖事。' },
        { group: '服務共融聖事', name: '婚配聖事（Matrimony）', desc: '一男一女在天主前締結終身不渝、彼此忠貞且向生命敞開的愛情盟約，成為「家庭教會」的基石。' },
      ],
      faqEyebrow: '誠懇提問，清晰解答',
      faqTitle: '初識天主教常有的五個問題',
      faqDesc: '參考護教與教理傳統，直接回應大眾最常關心的疑問（點擊即可展開）。',
      faqs: [
        {
          q: '天主教和基督教（新教）是什麼關係？',
          a: '廣義的基督宗教（Christianity）包含天主教、東正教與十六世紀宗教改革後興起的基督新教（中文日常常簡稱為「基督教」）。三者同信唯一的天主（上帝）、聖三奧蹟與耶穌基督的救贖；天主教完整承襲了自宗徒聖伯多祿以來兩千年不間斷的宗徒傳承、七件聖事、普世共融，以及聖經與聖傳相輔相成的啟示寶庫。',
        },
        {
          q: '天主教徒是「拜聖母」或「拜偶像」嗎？',
          a: '不是。天主教在教義上嚴格區分「朝拜（Latria）」與「敬禮（Dulia）」。唯有造物主天主配受朝拜；聖母瑪利亞與歷代聖人是受造物，我們尊敬聖母是因為天主揀選她成為耶穌的母親，並請她在天主台前為我們轉禱，正如我們在世上也會請親友代禱一樣。聖像與十字架如同摯愛親人的相片，幫助心靈凝神祈禱，而非被當作神明本身。',
        },
        {
          q: '信仰天主教和現代科學衝突嗎？',
          a: '不衝突。天主教堅信真理同出於一位造物主，「信仰與理性猶如兩翼，使人類精神得以飛翔而默觀真理」（聖若望保祿二世）。現代遺傳學之父孟德爾神父、提出「宇宙大爆炸理論」的勒梅特神父等傑出科學家，都是虔誠的天主教神職人員。',
        },
        {
          q: '我還不是教友，可以走進天主教堂嗎？',
          a: '非常歡迎！天主教堂在開放時間內向所有人敞開。無論你想安靜坐一會兒，還是旁聽主日彌撒，都可以自由入座。只需保持輕聲安靜、尊重禮儀；在「領聖體」環節留座靜默祈禱即可。',
        },
        {
          q: '如果我想深入學習並領洗成為天主教徒，該怎麼做？',
          a: '成年人通常透過參加本地堂區的「慕道班（RCIA）」認識信仰。慕道期一般為一年左右，期間你可以自由提問、閱讀《聖經》與《天主教教理》、體驗團體生活，沒有任何強迫。確認自己的信仰意願後，通常在每年復活節守夜禮中領受洗禮。',
        },
      ],
    },
    prayers: {
      pageTitle: '祈禱經文',
      pageDesc: '天主教繁體中文標準經文（天主經、聖母經、宗徒信經）與玫瑰經二十端奧蹟完整指南。',
      eyebrow: 'ORA ET LABORA · 祈禱與勞作',
      bannerTitle: '常用經文與玫瑰經指南',
      bannerLead: '「祈禱是舉心向往天主，或向天主求合宜的恩惠。」——聖若望·達瑪森。願這些代代相傳的經文，成為你與主親近的橋樑。',
      basicEyebrow: '每日基本經文',
      basicTitle: '天主教常用祈禱經文',
      fontSizeLabel: '閱讀字號：',
      sizes: { normal: '標準', large: '大號', xlarge: '特大' },
      basicPrayers: [
        { title: '十字聖號經', latin: 'Signum Crucis', text: '因父、及子、及聖神之名。亞孟。' },
        {
          title: '天主經（主禱文）',
          latin: 'Pater Noster',
          text: '我們的天父，願祢的名受顯揚；願祢的國來臨；願祢的旨意奉行在人間，如同在天上。求祢今天賞給我們日用的食糧；求祢寬恕我們的罪過，如同我們寬恕別人一樣；不要讓我們陷於誘惑；但救我們免於凶惡。亞孟。',
        },
        {
          title: '聖母經',
          latin: 'Ave Maria',
          text: '萬福瑪利亞，妳充滿聖寵，主與妳同在。妳在婦女中受讚頌，妳的親子耶穌同受讚頌。天主聖母瑪利亞，求妳現在和我們臨終時，為我們罪人祈求天主。亞孟。',
        },
        {
          title: '聖三光榮頌',
          latin: 'Gloria Patri',
          text: '願光榮歸於父、及子、及聖神。起初如何，今日亦然，直到永遠。亞孟。',
        },
        {
          title: '宗徒信經',
          latin: 'Symbolum Apostolorum',
          text: '我信全能的天主父，天地萬物的創造者。我信父的唯一子，我們的主耶穌基督。祂因聖神降孕，由童貞瑪利亞誕生。祂在比拉多執政時蒙難，被釘在十字架上，死而安葬。祂下降陰府，第三日從死者中復活。祂升了天，坐在全能天主父的右邊。祂要從天降來，審判生者死者。我信聖神。我信聖而公教會，諸聖的相通。罪過的赦免。肉身的復活。永恆的生命。亞孟。',
        },
        {
          title: '法蒂瑪祈禱文（每端玫瑰經後）',
          latin: 'Oratio Fatimae',
          text: '吾主耶穌，請寬恕我們的罪過，助我們免陷地獄永火，求祢把眾人的靈魂，特別是那些最需要祢憐憫的靈魂，領到天國裡去。',
        },
      ],
      rosaryEyebrow: 'ROSARIUM · 玫瑰經默想',
      rosaryTitle: '玫瑰經祈禱完整指南',
      rosaryIntro: '按天主教傳統，每週各日默想不同奧蹟；點擊下方按鈕可自由切換四組奧蹟。',
      rosaryAutoTipPrefix: '今天是',
      rosaryAutoTipMid: '，已為你自動選中今日傳統默想的「',
      rosaryAutoTipSuffix: '」。你也可以點擊下方自由切換。',
      weekdays: ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'],
      stepsTitle: '誦念基本步驟',
      steps: [
        { label: '開始：', text: '手握十字架劃十字聖號 → 《宗徒信經》1 遍 → 《天主經》1 遍 → 《聖母經》3 遍（求信、望、愛三德）→ 《聖三光榮頌》1 遍。' },
        { label: '默想五端奧蹟：', text: '每一端先宣讀奧蹟名稱與福音場景 → 《天主經》1 遍 → 緩聲誦念《聖母經》10 遍並默想基督事蹟 → 《聖三光榮頌》1 遍 → 《法蒂瑪祈禱文》1 遍。' },
        { label: '結束：', text: '五端完畢後，可加念《又聖母經》或向天主獻上今日祈禱意向，以十字聖號結束。' },
      ],
      versePrefix: '參考福音：',
      mysteries: [
        {
          id: 'joyful',
          name: '歡喜五端',
          days: '星期一、星期六',
          dayNums: [1, 6],
          theme: '默想救主降生成人與聖家謙卑順服的奧蹟',
          items: [
            { title: '第一端：聖母領報', verse: '路 1:26–38', fruit: '靈修果實：謙遜與承行主旨' },
            { title: '第二端：聖母往見表姐依撒伯爾', verse: '路 1:39–56', fruit: '靈修果實：愛德與喜樂服務' },
            { title: '第三端：耶穌誕生於白冷', verse: '路 2:1–20', fruit: '靈修果實：神貧與簡樸之心' },
            { title: '第四端：聖母獻耶穌於聖殿', verse: '路 2:22–38', fruit: '靈修果實：服從與全心奉獻' },
            { title: '第五端：耶穌十二齡講道', verse: '路 2:41–52', fruit: '靈修果實：在日常中尋找耶穌' },
          ],
        },
        {
          id: 'luminous',
          name: '光明五端',
          days: '星期四',
          dayNums: [4],
          theme: '默想耶穌公開傳教、顯露天國真光的奧蹟',
          items: [
            { title: '第一端：耶穌約旦河受洗', verse: '瑪 3:13–17', fruit: '靈修果實：向聖神敞開心門' },
            { title: '第二端：加納婚宴變水為酒', verse: '若 2:1–11', fruit: '靈修果實：藉聖母信賴耶穌' },
            { title: '第三端：耶穌宣講天國福音並勸人悔改', verse: '谷 1:14–15', fruit: '靈修果實：真心悔改與皈依' },
            { title: '第四端：大博爾山顯聖容', verse: '瑪 17:1–8', fruit: '靈修果實：渴望成聖與傾聽聖子' },
            { title: '第五端：耶穌建立聖體聖事', verse: '路 22:14–20', fruit: '靈修果實：敬愛並勤領聖體' },
          ],
        },
        {
          id: 'sorrowful',
          name: '痛苦五端',
          days: '星期二、星期五',
          dayNums: [2, 5],
          theme: '默想耶穌為救贖世人甘願受苦受難的深情大愛',
          items: [
            { title: '第一端：耶穌山園祈禱流血汗', verse: '路 22:39–46', fruit: '靈修果實：痛悔己罪與順服父旨' },
            { title: '第二端：耶穌受鞭打之苦', verse: '若 19:1', fruit: '靈修果實：克制私慾與心靈純潔' },
            { title: '第三端：耶穌受茨冠之辱', verse: '瑪 27:27–31', fruit: '靈修果實：克服驕傲與世俗虛榮' },
            { title: '第四端：耶穌背負十字架上加爾瓦略山', verse: '若 19:17', fruit: '靈修果實：忍耐背起每日的十字架' },
            { title: '第五端：耶穌被釘十字架上死', verse: '路 23:33–46', fruit: '靈修果實：寬恕仇敵與捨己之愛' },
          ],
        },
        {
          id: 'glorious',
          name: '榮福五端',
          days: '星期三、星期日（主日）',
          dayNums: [0, 3],
          theme: '默想耶穌戰勝死亡、聖神降臨與天國永生的希望',
          items: [
            { title: '第一端：耶穌光榮復活', verse: '路 24:1–12', fruit: '靈修果實：堅固信德與復活喜樂' },
            { title: '第二端：耶穌升天', verse: '宗 1:6–11', fruit: '靈修果實：懷抱望德、嚮往天鄉' },
            { title: '第三端：聖神降臨', verse: '宗 2:1–13', fruit: '靈修果實：熱心福傳與領受聖神七恩' },
            { title: '第四端：聖母蒙召升天', verse: '默 12:1', fruit: '靈修果實：祈求善終之恩' },
            { title: '第五端：天主光榮聖母為天地母皇', verse: '默 12:1–5', fruit: '靈修果實：信賴聖母的慈愛轉禱' },
          ],
        },
      ],
    },
    liturgy: {
      pageTitle: '聖言與聖人',
      pageDesc: '天主教每日聖言默想指引、禮儀年曆季節色彩與歷代聖人傳記。',
      eyebrow: 'ANNUS LITURGICUS · 聖言、禮儀與聖人',
      bannerTitle: '每日讀經、禮儀年曆與聖人故事',
      bannerLead: '教會在周而復始的禮儀年中，帶領我們藉著《聖經》聖言與諸聖芳表，把每一天都轉化為與主同行的朝聖之路。',
      dailyEyebrow: '每日聖言',
      dailyTitle: '與普世教會一同聆聽每日聖經',
      dailyDesc: '全球天主教會每天共享統一的彌撒讀經安排，讓世界各地的信友在同一天默想同一段天主聖言。',
      lectioTitle: '聖言誦讀四步法（Lectio Divina）',
      lectioSteps: [
        { label: '誦讀（Lectio）', desc: '安靜緩慢地讀一遍當日福音，留意輕輕觸動內心的詞句。' },
        { label: '默想（Meditatio）', desc: '問自己：「主今天透過這句話想向我傳遞什麼平安或提醒？」' },
        { label: '祈禱（Oratio）', desc: '以感恩、讚美或坦誠的祈求回應天主。' },
        { label: '默觀（Contemplatio）', desc: '放下言語與憂慮，在天主的慈愛注視中靜靜安息。' },
      ],
      lectioLinkText: '閱讀完整聖言誦讀指南 →',
      lectioArticleSlug: 'tw-what-is-catholicism',
      resourcesTitle: '權威每日彌撒讀經入口',
      resourcesQuote: '「祢的話是我步履前的靈燈，是我路途上的光明。」（詠 119:105）',
      resourcesBody: '為確保每日彌撒經文與思高聖經譯本準確無誤，推薦配合以下權威天主教資源收聽或閱讀當日完整讀經：',
      resourcesLinks: [
        { label: '梵蒂岡新聞網（繁體）· 每日聖言 ↗', href: 'https://www.vaticannews.va/zht/word-of-the-day.html' },
        { label: '香港教區禮儀委員會 · 每日讀經 ↗', href: 'https://catholic-dlc.org.hk/' },
      ],
      seasonsEyebrow: '禮儀年曆',
      seasonsTitle: '認識教會的禮儀季節與聖衣色彩',
      seasonsDesc: '走進教堂時，你可以透過祭台布和神父祭披的顏色，一眼辨認教會正處於哪一個禮儀季節。',
      seasons: [
        { name: '將臨期（Advent）', colorName: '禮儀色：紫色', colorHex: '#5B327A', period: '聖誕節前四個主日', desc: '新禮儀年的開端。教會懷著喜樂的期待與心靈的警醒，準備迎接基督的降生與末世的再來。' },
        { name: '聖誕期（Christmas）', colorName: '禮儀色：白色 / 金色', colorHex: '#C5A059', period: '12月25日至主受洗節', desc: '歡慶天主聖言降生成人、居住在我們中間的奧蹟，涵蓋聖家節、天主之母節與主顯節。' },
        { name: '四旬期（Lent）', colorName: '禮儀色：紫色', colorHex: '#5B327A', period: '聖灰禮儀日至聖週四（40天）', desc: '以祈禱、守齋與施捨回應天主的慈悲，與基督一同走過曠野與苦路，預備迎接復活奧蹟。' },
        { name: '復活期（Easter）', colorName: '禮儀色：白色 / 金色', colorHex: '#C5A059', period: '復活節至聖神降臨節（50天）', desc: '教會最隆重喜樂的季節，歡呼基督戰勝死亡、賜予世人嶄新的永生希望。' },
        { name: '常年期（Ordinary Time）', colorName: '禮儀色：綠色', colorHex: '#2E6B47', period: '全年其餘 33 或 34 週', desc: '象徵生命的成長與希望。在平淡日常中藉著連續宣讀福音，一步步跟隨基督學習愛與服務。' },
        { name: '聖神降臨與殉道瞻禮', colorName: '禮儀色：紅色', colorHex: '#8E1D26', period: '聖枝主日、聖週五、聖神降臨及殉道聖人日', desc: '紅色象徵聖神的火焰與基督及殉道聖人為真理傾流的鮮血，激勵信友勇敢作證。' },
      ],
      saintsEyebrow: '諸聖相通',
      saintsTitle: '歷代聖人傳記',
      saintsDesc: '他們是教會歷史上閃耀的星辰，在不同的時代以各自獨特的方式活出了福音的喜樂。',
      feastPrefix: '瞻禮日：',
      patronPrefix: '主保：',
    },
    articles: {
      pageTitle: '福傳專欄',
      pageDesc: '真光福傳天主教信仰文章、靈修札記、禮儀釋義與聖經默想專欄。',
      eyebrow: 'SCRIPTA · 福傳文章與靈修分享',
      bannerTitle: '福傳專欄',
      bannerLead: '在這裡閱讀關於天主教教義、禮儀美感、聖經默想與當代信仰生活的深度文章。',
      allCategory: '全部',
      readMore: '閱讀全文 →',
      authorPrefix: '作者：',
      backToList: '← 返回福傳專欄列表',
      contactCta: '交流疑問或聯絡慕道',
      emptyNote: '目前語言分類正在持續補充文章，敬請期待。',
    },
    contact: {
      pageTitle: '慕道與聯絡',
      pageDesc: '了解如何參加天主教慕道班（RCIA）、第一次走進天主教堂的小貼士，以及與真光福傳取得聯絡。',
      eyebrow: 'VENITE ET VIDETE · 你們來看看吧（若 1:39）',
      bannerTitle: '慕道入門與聯絡方式',
      bannerLead: '如果你渴望更深認識天主教信仰、尋找身邊的天主教堂，或希望我們為你和家人的意向獻上祈禱，歡迎與我們聯絡。',
      rciaEyebrow: '慕道指引',
      rciaTitle: '成人慕道班（RCIA）完整流程',
      rciaDesc: '成為天主教徒是一段自由、平和、充滿陪伴的信仰旅程。',
      rciaSteps: [
        { step: '第一步 · 初識與慕道', desc: '帶著你的好奇與人生疑問走進當地天主教堂，向堂區神父、修女或慕道班負責教友諮詢報名。此時沒有任何約束或承諾壓力。' },
        { step: '第二步 · 慕道培育期', desc: '通常每週一次聚會，透過《聖經》與《天主教教理》系統認識基督生平、教會歷史、七件聖事與祈禱生活，並與同行的慕道友交流分享。' },
        { step: '第三步 · 甄選與淨煉', desc: '在四旬期期間，已堅定信仰意願的慕道者經由主教收錄，藉著祈禱與省察預備心靈，迎接生命的更新。' },
        { step: '第四步 · 領洗入教與釋奧期', desc: '通常在復活節守夜禮中領受聖洗、堅振與初領聖體三件入門聖事，正式加入天主教大家庭，並在團體陪伴中持續紮根成長。' },
      ],
      tipsEyebrow: '首次進堂小貼士',
      tipsTitle: '第一次走進天主教堂需要注意什麼？',
      tips: [
        { label: '著裝得體整潔：', text: '不必過於正式，整潔端莊即可，進入聖堂請將手機調至靜音。' },
        { label: '自由入座觀禮：', text: '可選擇中間或偏後排座位，隨著大家起立、坐下或安靜聆聽即可，無需緊張。' },
        { label: '關於領聖體：', text: '領聖體僅限已領洗的天主教友。未領洗的朋友可以留在座位靜默祈禱，或雙手交叉貼胸前請神父降福。' },
        { label: '主動打聲招呼：', text: '彌撒結束後，通常可以在聖堂門口遇到神父或熱心的教友，告訴他們你是第一次來，他們會非常樂意為你介紹慕道班時間。' },
      ],
      contactEyebrow: '聯絡我們',
      contactTitle: '慕道諮詢、投稿與代禱意向',
      contactDesc: '本站由熱心教友維護，歡迎一切善意的信仰探討、文章投稿、勘誤建議或代禱請求。',
      emailLabel: '電子郵箱：',
      websiteLabel: '網站地址：',
      parishLabel: '尋找當地堂區：',
      parishHint: '可在地圖應用搜尋「天主教堂」，查看所在城市主教座堂或附近堂區的開放與彌撒時間。',
      orthodoxLabel: '正統信仰聲明：',
      orthodoxText: '本站所有內容力求忠實於《聖經》、聖傳及《天主教教理》。如發現任何表述疏漏，懇請來信指正，願一切光榮歸於天主。',
    },
  },

  en: {
    siteName: 'Lux Vera',
    siteSub: 'Catholic Faith & Spirituality',
    siteTagline: 'Catholic Faith, Scripture & Prayer',
    defaultDesc: 'Lux Vera — Discovering the goodness, truth, and beauty of the Catholic Faith through clear teaching, classic prayers, daily Scripture, and the witness of the saints.',
    mottoLatin: 'IN LUMINE TUO VIDEBIMUS LUMEN',
    mottoTranslation: 'In your light we see light (Psalm 36:9)',
    skipToContent: 'Skip to main content',
    menuLabel: 'Menu',
    nav: {
      home: 'Home',
      faith: 'The Faith',
      prayers: 'Prayers',
      liturgy: 'Word & Saints',
      articles: 'Articles',
      contact: 'Come & See',
    },
    footer: {
      about: 'Rooted in two millennia of Catholic tradition, Lux Vera shares the goodness, truth, and beauty of Jesus Christ with seekers and believers in Chinese and English.',
      amdg: 'Ad Majorem Dei Gloriam · For the Greater Glory of God',
      exploreTitle: 'Explore',
      resourcesTitle: 'Official Church Resources',
      resources: [
        { label: 'The Holy See (Vatican.va)', href: 'https://www.vatican.va/' },
        { label: 'Vatican News', href: 'https://www.vaticannews.va/en.html' },
        { label: 'USCCB Daily Readings', href: 'https://bible.usccb.org/' },
        { label: 'Catechism of the Catholic Church', href: 'https://www.vatican.va/archive/ENG0015/_INDEX.HTM' },
      ],
      copyright: 'Lux Vera (173682.xyz) · All Rights Reserved',
      peace: 'Non-profit Catholic evangelization · Peace be with you',
    },
    home: {
      eyebrow: '✠ LUX VERA · GOODNESS, TRUTH & BEAUTY',
      heroTitleLine1: 'I am the Light of the world;',
      heroTitleLine2: 'whoever follows me will not walk in darkness',
      heroLead:
        'Welcome to Lux Vera. For two thousand years, the Catholic Church has preserved the living Gospel of Jesus Christ through Scripture, the Sacraments, sacred beauty, and charity. Whether you are asking honest questions for the first time or seeking a deeper rhythm of prayer, there is a place for you here.',
      ctaPrimary: 'Explore the Catholic Faith',
      ctaSecondary: 'Pray the Rosary & Classics',
      gospelLabel: 'GOSPEL MEDITATION · VERBUM DEI',
      gospelQuote:
        '“Come to me, all you who labor and are burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am meek and humble of heart; and you will find rest for yourselves.”',
      gospelCite: '— Matthew 11:28–29',
      gospelLink: 'Learn Lectio Divina (Sacred Reading) →',
      journeyEyebrow: 'WHEREVER YOU ARE ON THE JOURNEY',
      journeyTitle: 'Start Where Your Heart Is Asking',
      journeyDesc: 'Whether you arrive with questions, weariness, or a longing to grow deeper, begin with the path made for you.',
      journeys: [
        {
          icon: '✦',
          badge: 'Seekers & Inquirers',
          title: 'Curious about Catholicism?',
          desc: 'Clear, honest answers on the Trinity, the Seven Sacraments, Mary, science and faith, and Church history—without jargon.',
          subPath: '/faith',
          cta: 'Explore Core Beliefs & Q&A',
        },
        {
          icon: '❦',
          badge: 'Daily Prayer',
          title: 'Looking for peace in prayer?',
          desc: 'Pray the timeless words of the Church—from the Our Father to a day-by-day guided Rosary with adjustable reading text.',
          subPath: '/prayers',
          cta: 'Open the Prayer Guide',
        },
        {
          icon: '✠',
          badge: 'Deepen Your Faith',
          title: 'Growing in Christ & the Church?',
          desc: 'Walk with the liturgical seasons, practice Lectio Divina, and learn from the lives of great saints across the centuries.',
          subPath: '/liturgy',
          cta: 'Read Word & Saints',
        },
      ],
      pillarsEyebrow: 'FOUR PILLARS OF LUX VERA',
      pillarsTitle: 'Encounter Christ in Truth, Worship & Daily Life',
      pillarsDesc: 'Crafted for calm, distraction-free reading on phone or desktop.',
      pillars: [
        {
          icon: '✠',
          title: 'Catholic Beliefs & Honest Q&A',
          desc: 'Understand the Creed, the Seven Sacraments, and clear answers to the most common questions about Catholic teaching.',
          subPath: '/faith',
          cta: 'Discover the Faith',
        },
        {
          icon: '❦',
          title: 'Classic Prayers & the Rosary',
          desc: 'Essential Catholic prayers and an interactive guide to all twenty Mysteries of the Rosary aligned with each day of the week.',
          subPath: '/prayers',
          cta: 'Begin Praying',
        },
        {
          icon: '✦',
          title: 'Daily Scripture & the Saints',
          desc: 'Learn the monastic practice of Lectio Divina, explore the Church’s liturgical colors, and meet inspiring saints.',
          subPath: '/liturgy',
          cta: 'Explore Word & Saints',
        },
        {
          icon: '✎',
          title: 'Evangelization Essays',
          desc: 'Thoughtful reflections on the Mass, Church history, prayer, and living the Gospel in a noisy modern world.',
          subPath: '/articles',
          cta: 'Browse All Articles',
        },
      ],
      articlesEyebrow: 'ESSAYS & REFLECTIONS',
      articlesTitle: 'Featured Catholic Articles',
      articlesDesc: 'Clear, faithful writing rooted in Scripture, Tradition, and the Catechism.',
      readMore: 'Read article →',
      allArticlesCta: 'View All Articles',
      saintsEyebrow: 'COMMUNION OF SAINTS',
      saintsTitle: 'Witnesses Across the Centuries',
      saintsDesc: 'Saints are not people who were born flawless, but ordinary men and women who let God’s grace shine through their lives.',
      feastPrefix: 'Feast Day: ',
      moreSaintsCta: 'Meet More Saints & Liturgical Year',
      inviteEyebrow: 'COME AND SEE · JOHN 1:39',
      inviteTitle: 'Thinking about visiting a Catholic church for the first time?',
      inviteDesc: 'Read our welcoming guide to your first Sunday Mass and the OCIA / RCIA journey, or reach out with your questions and prayer intentions.',
      inviteCta: 'Visit Come & See Guide',
    },
    faith: {
      pageTitle: 'The Catholic Faith',
      pageDesc: 'Core Catholic beliefs, the Seven Sacraments, and honest answers to common questions.',
      eyebrow: 'FIDES ET RATIO · FAITH AND REASON',
      bannerTitle: 'Discover the Catholic Faith',
      bannerLead:
        'Being Catholic is not merely following a list of rules—it is a living encounter with Jesus Christ, handed down faithfully from the Apostles to our own day.',
      coreEyebrow: 'FOUNDATIONS',
      coreTitle: 'Three Pillars of What Catholics Believe',
      coreDesc: 'For two millennia, Christians across the world have professed these enduring truths in the Creed.',
      pillars: [
        {
          title: '1. One God in Three Persons',
          desc: 'We believe in one almighty, all-good Creator. The one true God is an eternal communion of love: Father, Son, and Holy Spirit—three distinct Persons in one divine nature.',
        },
        {
          title: '2. The Incarnation & Redemption',
          desc: 'Out of boundless love, God sent his only Son, Jesus Christ, to become man. He proclaimed the Kingdom, suffered and died on the Cross for our sins, and rose gloriously on the third day to open eternal life to all.',
        },
        {
          title: '3. One, Holy, Catholic & Apostolic Church',
          desc: 'Christ founded his Church on the Apostles with St. Peter as their rock, and sent the Holy Spirit to guide her. Through Word, Sacraments, and charity, the Church brings Christ’s saving presence to every generation.',
        },
      ],
      scriptureQuote: '“For God so loved the world that he gave his only Son, so that everyone who believes in him might not perish but might have eternal life.”',
      scriptureCite: '— John 3:16',
      sacramentsEyebrow: 'SIGNS OF GRACE',
      sacramentsTitle: 'The Seven Sacraments',
      sacramentsDesc: 'Instituted by Christ and entrusted to the Church, the Sacraments are visible signs through which God pours out his invisible grace at every pivotal stage of life.',
      sacraments: [
        { group: 'Initiation', name: 'Baptism', desc: 'The gateway to life in the Spirit. Through water and the Word, we are freed from sin, reborn as children of God, and united to Christ’s Body, the Church.' },
        { group: 'Initiation', name: 'Confirmation', desc: 'Deepens baptismal grace and seals the believer with the gifts of the Holy Spirit to bear courageous witness to Christ in word and deed.' },
        { group: 'Initiation', name: 'The Holy Eucharist', desc: 'The source and summit of Christian life. At Mass, bread and wine truly become the Body and Blood of Christ to nourish our souls.' },
        { group: 'Healing', name: 'Reconciliation (Confession)', desc: 'Through sincere repentance and absolution via a priest, Christ extends his boundless mercy, forgiving sins and restoring peace of conscience.' },
        { group: 'Healing', name: 'Anointing of the Sick', desc: 'Brings spiritual strength, peace, and—if God wills—physical healing to those facing serious illness or the frailty of age.' },
        { group: 'Service of Communion', name: 'Holy Orders', desc: 'Continues the apostolic ministry of bishops, priests, and deacons to preach the Gospel, celebrate the Sacraments, and shepherd God’s people.' },
        { group: 'Service of Communion', name: 'Matrimony', desc: 'A lifelong covenant of faithful, life-giving love between one man and one woman, raised by Christ to be a “domestic church.”' },
      ],
      faqEyebrow: 'HONEST QUESTIONS, CLEAR ANSWERS',
      faqTitle: 'Five Questions People Often Ask',
      faqDesc: 'Select any question below to read a clear, concise explanation.',
      faqs: [
        {
          q: 'How is Catholicism related to Protestant Christianity?',
          a: 'Catholics, Eastern Orthodox, and Protestants all share faith in the Triune God and salvation through Jesus Christ. The Catholic Church is the original historic Church tracing an unbroken line of bishops back to St. Peter and the Apostles, preserving all seven Sacraments, global unity in communion with the Pope, and both Sacred Scripture and Sacred Tradition.',
        },
        {
          q: 'Do Catholics worship Mary or statues?',
          a: 'No. Catholic teaching strictly reserves worship (latria) for God alone. We honor Mary because God chose her to be the Mother of Jesus, and we ask for her prayers just as we ask friends and family to pray for us. Statues and crucifixes are visual reminders of those we love in heaven—much like keeping photographs of family—not objects of worship.',
        },
        {
          q: 'Does Catholic faith conflict with modern science?',
          a: 'Not at all. Because all truth comes from one Creator, “faith and reason are like two wings on which the human spirit rises to the contemplation of truth” (St. John Paul II). Catholic priests like Fr. Gregor Mendel (founder of modern genetics) and Fr. Georges Lemaître (proposer of the Big Bang theory) pioneered major scientific breakthroughs.',
        },
        {
          q: 'Can I attend a Catholic Mass if I am not Catholic?',
          a: 'Yes—you are warmly welcome! You may sit anywhere in the church and simply follow along by standing, sitting, and listening. When Catholics go forward to receive Holy Communion, non-Catholics may remain seated in quiet prayer, or come forward with arms crossed over the chest to receive a blessing.',
        },
        {
          q: 'How does someone become Catholic?',
          a: 'Adults typically join a local parish’s OCIA (Order of Christian Initiation of Adults, formerly RCIA) program. Over several months, you explore Scripture, the Catechism, and prayer in a welcoming group with zero pressure. Those who choose to enter full communion are usually welcomed into the Church at the Easter Vigil.',
        },
      ],
    },
    prayers: {
      pageTitle: 'Catholic Prayers & Rosary',
      pageDesc: 'Essential Catholic prayers (Our Father, Hail Mary, Apostles’ Creed) and an interactive daily Rosary guide.',
      eyebrow: 'ORA ET LABORA · PRAY AND WORK',
      bannerTitle: 'Essential Prayers & Rosary Guide',
      bannerLead: '“Prayer is the raising of one’s mind and heart to God or the requesting of good things from God.” — St. John Damascene.',
      basicEyebrow: 'FOUNDATIONAL PRAYERS',
      basicTitle: 'Timeless Catholic Prayers',
      fontSizeLabel: 'Text size:',
      sizes: { normal: 'Standard', large: 'Large', xlarge: 'Extra Large' },
      basicPrayers: [
        { title: 'Sign of the Cross', latin: 'Signum Crucis', text: 'In the name of the Father, and of the Son, and of the Holy Spirit. Amen.' },
        {
          title: 'The Lord’s Prayer (Our Father)',
          latin: 'Pater Noster',
          text: 'Our Father, who art in heaven, hallowed be thy name; thy kingdom come, thy will be done on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen.',
        },
        {
          title: 'Hail Mary',
          latin: 'Ave Maria',
          text: 'Hail Mary, full of grace, the Lord is with thee. Blessed art thou amongst women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.',
        },
        {
          title: 'Glory Be',
          latin: 'Gloria Patri',
          text: 'Glory be to the Father, and to the Son, and to the Holy Spirit, as it was in the beginning, is now, and ever shall be, world without end. Amen.',
        },
        {
          title: 'The Apostles’ Creed',
          latin: 'Symbolum Apostolorum',
          text: 'I believe in God, the Father Almighty, Creator of heaven and earth, and in Jesus Christ, his only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died and was buried; he descended into hell; on the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God the Father Almighty; from there he will come to judge the living and the dead. I believe in the Holy Spirit, the holy catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen.',
        },
        {
          title: 'Fatima Prayer (After Each Decade)',
          latin: 'Oratio Fatimae',
          text: 'O my Jesus, forgive us our sins, save us from the fires of hell, lead all souls to heaven, especially those most in need of thy mercy. Amen.',
        },
      ],
      rosaryEyebrow: 'ROSARIUM · CONTEMPLATING CHRIST WITH MARY',
      rosaryTitle: 'Complete Guide to Praying the Rosary',
      rosaryIntro: 'The Church meditates on four sets of Mysteries across the week. Select any tab below to pray along.',
      rosaryAutoTipPrefix: 'Today is ',
      rosaryAutoTipMid: ' — we have highlighted today’s traditional ',
      rosaryAutoTipSuffix: '. You can switch to any set of Mysteries below.',
      weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      stepsTitle: 'How to Pray the Rosary',
      steps: [
        { label: 'Opening: ', text: 'Make the Sign of the Cross → Pray the Apostles’ Creed (1x) → Our Father (1x) → Hail Mary (3x for faith, hope, and charity) → Glory Be (1x).' },
        { label: 'Each Decade (5x): ', text: 'Announce the Mystery and pause to picture the Gospel scene → Our Father (1x) → Hail Mary (10x slowly while meditating on Christ) → Glory Be (1x) → Fatima Prayer (1x).' },
        { label: 'Closing: ', text: 'Pray the Hail, Holy Queen (Salve Regina) and offer your personal intentions, ending with the Sign of the Cross.' },
      ],
      versePrefix: 'Scripture: ',
      mysteries: [
        {
          id: 'joyful',
          name: 'Joyful Mysteries',
          days: 'Monday & Saturday',
          dayNums: [1, 6],
          theme: 'Contemplating the Incarnation and the hidden years of the Holy Family',
          items: [
            { title: '1. The Annunciation', verse: 'Luke 1:26–38', fruit: 'Fruit of the Mystery: Humility' },
            { title: '2. The Visitation', verse: 'Luke 1:39–56', fruit: 'Fruit of the Mystery: Love of Neighbor' },
            { title: '3. The Nativity of Our Lord', verse: 'Luke 2:1–20', fruit: 'Fruit of the Mystery: Poverty of Spirit' },
            { title: '4. The Presentation in the Temple', verse: 'Luke 2:22–38', fruit: 'Fruit of the Mystery: Obedience' },
            { title: '5. The Finding of Jesus in the Temple', verse: 'Luke 2:41–52', fruit: 'Fruit of the Mystery: Joy in Finding Jesus' },
          ],
        },
        {
          id: 'luminous',
          name: 'Luminous Mysteries',
          days: 'Thursday',
          dayNums: [4],
          theme: 'Contemplating the public ministry of Christ, the Light of the World',
          items: [
            { title: '1. The Baptism of Jesus in the Jordan', verse: 'Matt 3:13–17', fruit: 'Fruit of the Mystery: Openness to the Holy Spirit' },
            { title: '2. The Wedding Feast at Cana', verse: 'John 2:1–11', fruit: 'Fruit of the Mystery: To Jesus through Mary' },
            { title: '3. The Proclamation of the Kingdom', verse: 'Mark 1:14–15', fruit: 'Fruit of the Mystery: Conversion of Heart' },
            { title: '4. The Transfiguration', verse: 'Matt 17:1–8', fruit: 'Fruit of the Mystery: Desire for Holiness' },
            { title: '5. The Institution of the Eucharist', verse: 'Luke 22:14–20', fruit: 'Fruit of the Mystery: Adoration & Eucharistic Love' },
          ],
        },
        {
          id: 'sorrowful',
          name: 'Sorrowful Mysteries',
          days: 'Tuesday & Friday',
          dayNums: [2, 5],
          theme: 'Contemplating the Passion and redeeming love of Christ on the Cross',
          items: [
            { title: '1. The Agony in the Garden', verse: 'Luke 22:39–46', fruit: 'Fruit of the Mystery: Sorrow for Sin & Trust' },
            { title: '2. The Scourging at the Pillar', verse: 'John 19:1', fruit: 'Fruit of the Mystery: Purity of Heart' },
            { title: '3. The Crowning with Thorns', verse: 'Matt 27:27–31', fruit: 'Fruit of the Mystery: Moral Courage' },
            { title: '4. The Carrying of the Cross', verse: 'John 19:17', fruit: 'Fruit of the Mystery: Patience in Trials' },
            { title: '5. The Crucifixion and Death of Jesus', verse: 'Luke 23:33–46', fruit: 'Fruit of the Mystery: Forgiveness & Self-Giving Love' },
          ],
        },
        {
          id: 'glorious',
          name: 'Glorious Mysteries',
          days: 'Wednesday & Sunday',
          dayNums: [0, 3],
          theme: 'Contemplating Christ’s Resurrection, Pentecost, and our eternal hope',
          items: [
            { title: '1. The Resurrection', verse: 'Luke 24:1–12', fruit: 'Fruit of the Mystery: Faith & Easter Joy' },
            { title: '2. The Ascension', verse: 'Acts 1:6–11', fruit: 'Fruit of the Mystery: Hope & Desire for Heaven' },
            { title: '3. The Descent of the Holy Spirit', verse: 'Acts 2:1–13', fruit: 'Fruit of the Mystery: Zeal for the Gospel' },
            { title: '4. The Assumption of Mary', verse: 'Rev 12:1', fruit: 'Fruit of the Mystery: Grace of a Happy Death' },
            { title: '5. The Coronation of Mary', verse: 'Rev 12:1–5', fruit: 'Fruit of the Mystery: Trust in Mary’s Intercession' },
          ],
        },
      ],
    },
    liturgy: {
      pageTitle: 'Daily Word & Saints',
      pageDesc: 'Lectio Divina Scripture meditation, the Catholic liturgical year and colors, and inspiring lives of the saints.',
      eyebrow: 'ANNUS LITURGICUS · WORD, LITURGY & SAINTS',
      bannerTitle: 'Daily Scripture, Liturgical Year & Saints',
      bannerLead: 'Through the rhythm of the liturgical calendar, daily Scripture, and the communion of saints, the Church transforms ordinary time into a pilgrimage with Christ.',
      dailyEyebrow: 'DAILY SCRIPTURE',
      dailyTitle: 'Praying the Daily Mass Readings with the Universal Church',
      dailyDesc: 'Every day, Catholics around the globe listen to the exact same Scripture passages in the Holy Mass.',
      lectioTitle: 'Four Steps of Lectio Divina (Sacred Reading)',
      lectioSteps: [
        { label: 'Lectio (Read)', desc: 'Read the day’s Gospel slowly and attentively, noticing a single phrase that draws your heart.' },
        { label: 'Meditatio (Meditate)', desc: 'Ask quietly: “Lord, what are you saying to my life through these words today?”' },
        { label: 'Oratio (Pray)', desc: 'Respond honestly to God in thanksgiving, praise, sorrow, or trustful petition.' },
        { label: 'Contemplatio (Rest in God)', desc: 'Set aside words and anxious thoughts to simply rest in God’s loving presence.' },
      ],
      lectioLinkText: 'Read more on Catholic faith & prayer →',
      lectioArticleSlug: 'en-what-is-catholicism',
      resourcesTitle: 'Official Daily Mass Readings',
      resourcesQuote: '“Your word is a lamp for my feet, a light for my path.” (Psalm 119:105)',
      resourcesBody: 'Read or listen to the official daily Mass readings and Gospel reflections from trusted Catholic sources:',
      resourcesLinks: [
        { label: 'USCCB · Daily Mass Readings & Audio ↗', href: 'https://bible.usccb.org/' },
        { label: 'Vatican News · Word of the Day ↗', href: 'https://www.vaticannews.va/en/word-of-the-day.html' },
      ],
      seasonsEyebrow: 'THE LITURGICAL YEAR',
      seasonsTitle: 'Seasons & Vestment Colors of the Church',
      seasonsDesc: 'When you step into a Catholic church, the colors of the altar and vestments immediately tell you which season of salvation history we are celebrating.',
      seasons: [
        { name: 'Advent', colorName: 'Liturgical Color: Violet', colorHex: '#5B327A', period: 'Four Sundays before Christmas', desc: 'The beginning of the Church year—a season of watchful hope preparing for Christ’s birth and his return in glory.' },
        { name: 'Christmas', colorName: 'Liturgical Color: White / Gold', colorHex: '#C5A059', period: 'Dec 25 to the Baptism of the Lord', desc: 'Rejoicing in the Word made flesh dwelling among us, celebrating the Holy Family, Mary Mother of God, and Epiphany.' },
        { name: 'Lent', colorName: 'Liturgical Color: Violet', colorHex: '#5B327A', period: 'Ash Wednesday to Holy Thursday (40 Days)', desc: 'A penitential journey of prayer, fasting, and almsgiving preparing our hearts for Christ’s Passion and Resurrection.' },
        { name: 'Easter', colorName: 'Liturgical Color: White / Gold', colorHex: '#C5A059', period: 'Easter Sunday to Pentecost (50 Days)', desc: 'The summit of the Church year, proclaiming that Christ has conquered sin and death and opened new life to us.' },
        { name: 'Ordinary Time', colorName: 'Liturgical Color: Green', colorHex: '#2E6B47', period: '33 or 34 weeks throughout the year', desc: 'Green symbolizes growth and hope as we walk steadily through Christ’s public teachings in everyday life.' },
        { name: 'Pentecost & Martyrs', colorName: 'Liturgical Color: Red', colorHex: '#8E1D26', period: 'Palm Sunday, Good Friday, Pentecost & Martyrs', desc: 'Red recalls the fire of the Holy Spirit and the sacrificial blood shed by Christ and the martyrs for truth.' },
      ],
      saintsEyebrow: 'COMMUNION OF SAINTS',
      saintsTitle: 'Lives of the Saints',
      saintsDesc: 'Radiant witnesses from every century who lived the Gospel with courage, intellect, and humble love.',
      feastPrefix: 'Feast Day: ',
      patronPrefix: 'Patron of: ',
    },
    articles: {
      pageTitle: 'Articles',
      pageDesc: 'Catholic articles on theology, the Mass, prayer, Scripture, and modern Christian life.',
      eyebrow: 'SCRIPTA · ESSAYS & REFLECTIONS',
      bannerTitle: 'Evangelization Articles',
      bannerLead: 'Explore clear, faithful essays on Catholic doctrine, liturgical beauty, Scripture meditation, and everyday holiness.',
      allCategory: 'All',
      readMore: 'Read article →',
      authorPrefix: 'By ',
      backToList: '← Back to all articles',
      contactCta: 'Ask a question or explore OCIA',
      emptyNote: 'More essays in this language are being added soon.',
    },
    contact: {
      pageTitle: 'Come & See',
      pageDesc: 'How to explore the Catholic Faith (OCIA / RCIA), what to expect at your first Mass, and how to contact Lux Vera.',
      eyebrow: 'VENITE ET VIDETE · COME AND SEE (JOHN 1:39)',
      bannerTitle: 'Come & See · Contact Us',
      bannerLead: 'Whether you want to visit a parish for the first time, ask an honest question about Catholicism, or share a prayer intention, we are glad to hear from you.',
      rciaEyebrow: 'BECOMING CATHOLIC',
      rciaTitle: 'The OCIA / RCIA Journey',
      rciaDesc: 'Exploring the Catholic Church is a welcoming, unhurried journey with zero pressure.',
      rciaSteps: [
        { step: 'Step 1 · Inquiry', desc: 'Visit a local Catholic parish and ask about OCIA (Order of Christian Initiation of Adults). Bring your honest questions—there is no obligation to commit.' },
        { step: 'Step 2 · Catechumenate', desc: 'Meet weekly with clergy and fellow seekers to study Scripture, the Catechism, the Sacraments, and the life of prayer.' },
        { step: 'Step 3 · Purification & Enlightenment', desc: 'During Lent, those ready to embrace the Faith prepare their hearts through prayer, reflection, and the Rite of Election.' },
        { step: 'Step 4 · Sacraments of Initiation & Mystagogy', desc: 'Typically at the Easter Vigil, newcomers receive Baptism, Confirmation, and First Holy Communion, continuing to grow in community.' },
      ],
      tipsEyebrow: 'YOUR FIRST VISIT',
      tipsTitle: 'What to Expect at Your First Catholic Mass',
      tips: [
        { label: 'Come as you are: ', text: 'Neat, respectful everyday attire is completely fine. Simply silence your phone as you enter.' },
        { label: 'No pressure to know the responses: ', text: 'Feel free to sit in the middle or back pews and simply follow along by standing, sitting, and listening.' },
        { label: 'During Holy Communion: ', text: 'Communion is reserved for practicing Catholics. You are welcome to stay seated in quiet prayer, or walk forward with arms crossed over your chest for a blessing.' },
        { label: 'Say hello after Mass: ', text: 'Priests and parishioners usually greet visitors at the doors after Mass—mentioning it is your first visit is a wonderful way to connect.' },
      ],
      contactEyebrow: 'GET IN TOUCH',
      contactTitle: 'Questions, Submissions & Prayer Intentions',
      contactDesc: 'Lux Vera is maintained by lay Catholics dedicated to sharing the Gospel. We welcome thoughtful questions, articles, corrections, and prayer requests.',
      emailLabel: 'Email: ',
      websiteLabel: 'Website: ',
      parishLabel: 'Find a Local Parish: ',
      parishHint: 'Search “Catholic Church” on your maps app or visit Masstimes.org to find Sunday Mass schedules near you.',
      orthodoxLabel: 'Fidelity Statement: ',
      orthodoxText: 'All content on Lux Vera strives to remain faithful to Sacred Scripture, Sacred Tradition, and the Catechism of the Catholic Church. Please write to us if you spot any error.',
    },
  },
};
