/**
 * MiroFish v2 - 社会学/心理学理论库
 * 定义六大核心理论及其推演规则
 */

const THEORIES = {
  spiral: {
    id: 'spiral',
    name: '沉默的螺旋',
    nameEn: 'Spiral of Silence',
    author: '伊丽莎白·诺依曼 (Elisabeth Noelle-Neumann)',
    year: 1974,
    summary: '人们会感知周围的意见气候，当发觉自己的观点属于少数派时，倾向于保持沉默；而多数派则更敢于表达。这种机制导致优势意见越来越强，弱势意见越来越弱，形成螺旋效应。',
    keyMechanisms: [
      { name: '意见气候感知', desc: '个体通过媒体和社交观察判断主流意见' },
      { name: '准统计官能', desc: '人类天生具有感知社会意见分布的能力' },
      { name: '社会孤立恐惧', desc: '害怕被群体排斥而选择沉默' },
      { name: '表达意愿差异', desc: '多数派更愿意公开表达，少数派倾向沉默' }
    ],
    applicableConditions: [
      '存在道德或价值争议的议题',
      '议题具有高度社会关注度',
      '存在明确的多数/少数意见分化',
      '社交媒体放大了意见表达的可见性'
    ],
    predictionRules: [
      {
        condition: (ctx) => ctx.initialMajorityOpinion > 0.6,
        effect: '少数派沉默加速',
        outcome: (ctx) => ({
          description: `初始多数意见占比 ${(ctx.initialMajorityOpinion * 100).toFixed(0)}%，少数派将快速沉默`,
          confidenceDelta: 0.15,
          silenceRate: 0.7,
          mechanism: '准统计官能激活 → 社会孤立恐惧 → 表达抑制'
        })
      },
      {
        condition: (ctx) => ctx.issueControversy > 0.7,
        effect: '螺旋效应增强',
        outcome: (ctx) => ({
          description: `议题争议度 ${(ctx.issueControversy * 100).toFixed(0)}%，意见表达两极分化加剧`,
          confidenceDelta: 0.1,
          silenceRate: 0.5,
          mechanism: '高争议 → 强烈社会压力 → 螺旋加速'
        })
      },
      {
        condition: (ctx) => ctx.mediaExposure > 0.8,
        effect: '媒体放大效应',
        outcome: (ctx) => ({
          description: `媒体曝光度 ${(ctx.mediaExposure * 100).toFixed(0)}%，议程设置强化了意见气候感知`,
          confidenceDelta: 0.12,
          silenceRate: 0.6,
          mechanism: '媒体聚焦 → 意见气候强化 → 螺旋深化'
        })
      }
    ]
  },

  polarization: {
    id: 'polarization',
    name: '群体极化',
    nameEn: 'Group Polarization',
    author: '詹姆斯·斯托纳 (James Stoner)，后由迈尔斯、拉姆斯登等发展',
    year: 1961,
    summary: '群体讨论后，成员的态度会朝着原有倾向的更极端方向移动。原本激进的群体变得更激进，保守的变得更保守。这是由于社会比较、说服论据和群体认同的共同作用。',
    keyMechanisms: [
      { name: '社会比较', desc: '成员倾向于表现得比他人更符合群体规范' },
      { name: '说服性论据', desc: '讨论中强化原有倾向的论据被更多提及' },
      { name: '群体认同', desc: '为强化群体身份而采取更极端立场' },
      { name: '回音室效应', desc: '同质化群体内部信息重复强化' }
    ],
    applicableConditions: [
      '群体内部观点初始方向一致',
      '存在对立的外部群体',
      '社交媒体算法推荐导致信息茧房',
      '议题涉及群体身份认同'
    ],
    predictionRules: [
      {
        condition: (ctx) => ctx.groupHomogeneity > 0.7,
        effect: '回音室效应启动',
        outcome: (ctx) => ({
          description: `群体同质化程度 ${(ctx.groupHomogeneity * 100).toFixed(0)}%，内部观点快速极端化`,
          confidenceDelta: 0.18,
          polarizationRate: 0.65,
          mechanism: '同质群体 → 信息重复 → 论据极化 → 立场极端化'
        })
      },
      {
        condition: (ctx) => ctx.externalOpposition > 0.6,
        effect: '群体边界强化',
        outcome: (ctx) => ({
          description: `外部对立强度 ${(ctx.externalOpposition * 100).toFixed(0)}%，群体内部团结度提升但立场更极端`,
          confidenceDelta: 0.14,
          polarizationRate: 0.55,
          mechanism: '外部威胁 → 群体认同强化 → 内群体偏好 → 极端化'
        })
      },
      {
        condition: (ctx) => ctx.anonymityLevel > 0.7,
        effect: '去抑制效应',
        outcome: (ctx) => ({
          description: `匿名程度 ${(ctx.anonymityLevel * 100).toFixed(0)}%，网络去抑制导致极端表达增加`,
          confidenceDelta: 0.1,
          polarizationRate: 0.45,
          mechanism: '匿名 → 社会规范弱化 → 去抑制 → 极端表达'
        })
      }
    ]
  },

  agenda: {
    id: 'agenda',
    name: '议程设置',
    nameEn: 'Agenda Setting Theory',
    author: '马克斯韦尔·麦库姆斯 & 唐纳德·肖 (Maxwell McCombs & Donald Shaw)',
    year: 1972,
    summary: '媒体不能决定人们怎么想，但能决定人们想什么。媒体通过选择性报道和强调特定议题，影响公众对议题重要性的排序。',
    keyMechanisms: [
      { name: '显著性转移', desc: '媒体强调的议题在公众心中重要性提升' },
      { name: '框架效应', desc: '报道角度影响公众理解议题的方式' },
      { name: '属性议程设置', desc: '媒体突出议题的特定属性影响公众判断' },
      { name: '网络议程设置', desc: '媒体影响公众对议题间关系的认知' }
    ],
    applicableConditions: [
      '媒体集中报道特定议题',
      '公众对该议题缺乏直接经验',
      '存在多个竞争性议题',
      '新媒体与传统媒体形成共振'
    ],
    predictionRules: [
      {
        condition: (ctx) => ctx.mediaFrequency > 0.7,
        effect: '议程显著性提升',
        outcome: (ctx) => ({
          description: `媒体报道频率 ${(ctx.mediaFrequency * 100).toFixed(0)}%，议题在公众议程中的排名快速上升`,
          confidenceDelta: 0.16,
          agendaPower: 0.7,
          mechanism: '高频报道 → 显著性转移 → 公众关注 → 议题升温'
        })
      },
      {
        condition: (ctx) => ctx.publicDirectExperience < 0.3,
        effect: '媒体依赖增强',
        outcome: (ctx) => ({
          description: `公众直接经验不足 ${(ctx.publicDirectExperience * 100).toFixed(0)}%，对媒体信息依赖度高`,
          confidenceDelta: 0.12,
          agendaPower: 0.6,
          mechanism: '缺乏直接经验 → 媒体依赖 → 议程设置效果增强'
        })
      },
      {
        condition: (ctx) => ctx.frameStrength > 0.6,
        effect: '框架效应激活',
        outcome: (ctx) => ({
          description: `媒体框架强度 ${(ctx.frameStrength * 100).toFixed(0)}%，公众对议题的理解被特定框架主导`,
          confidenceDelta: 0.14,
          agendaPower: 0.55,
          mechanism: '强框架 → 属性凸显 → 认知塑造 → 态度影响'
        })
      }
    ]
  },

  cascade: {
    id: 'cascade',
    name: '信息级联',
    nameEn: 'Information Cascade',
    author: '苏希尔·比赫昌达尼 (Sushil Bikhchandani) 等',
    year: 1992,
    summary: '当个体观察到前面的人做出相同选择时，会忽略自己的私人信息而跟随大众，即使大众的选择可能是错误的。这种理性跟随会导致信息瀑布，形成看似一致但实际上脆弱的社会行为。',
    keyMechanisms: [
      { name: '贝叶斯更新', desc: '个体根据观察到的他人行为更新自己的信念' },
      { name: '私人信息忽略', desc: '当公共信号足够强时，个体忽略自己的判断' },
      { name: '临界质量', desc: '需要一定数量的先行者才能触发级联' },
      { name: '脆弱性', desc: '级联可能因一个反向信号而崩溃' }
    ],
    applicableConditions: [
      '行为具有可见性',
      '信息不对称，个体依赖他人判断',
      '存在社会学习的渠道',
      '决策成本较低，跟风门槛低'
    ],
    predictionRules: [
      {
        condition: (ctx) => ctx.socialVisibility > 0.7,
        effect: '行为传染加速',
        outcome: (ctx) => ({
          description: `行为可见度 ${(ctx.socialVisibility * 100).toFixed(0)}%，从众行为快速扩散`,
          confidenceDelta: 0.15,
          cascadeStrength: 0.7,
          mechanism: '行为可见 → 社会学习 → 信念更新 → 跟随行动'
        })
      },
      {
        condition: (ctx) => ctx.informationAsymmetry > 0.6,
        effect: '信息依赖增强',
        outcome: (ctx) => ({
          description: `信息不对称程度 ${(ctx.informationAsymmetry * 100).toFixed(0)}%，个体更依赖他人行为作为信息源`,
          confidenceDelta: 0.13,
          cascadeStrength: 0.6,
          mechanism: '信息不对称 → 私人信息弱化 → 公共信号主导 → 级联形成'
        })
      },
      {
        condition: (ctx) => ctx.decisionCost < 0.3,
        effect: '低门槛扩散',
        outcome: (ctx) => ({
          description: `行动成本低 ${(ctx.decisionCost * 100).toFixed(0)}%，跟风行为门槛极低导致快速扩散`,
          confidenceDelta: 0.1,
          cascadeStrength: 0.55,
          mechanism: '低成本 → 低风险 → 跟风意愿高 → 级联加速'
        })
      }
    ]
  },

  identity: {
    id: 'identity',
    name: '社会认同理论',
    nameEn: 'Social Identity Theory',
    author: '亨利·塔吉费尔 & 约翰·特纳 (Henri Tajfel & John Turner)',
    year: 1979,
    summary: '个体通过社会分类将自己归属于某个群体，通过内群体偏好和外群体贬损来维持积极的社会认同。群体成员身份对个体自我概念有重要影响。',
    keyMechanisms: [
      { name: '社会分类', desc: '将人划分为内群体和外群体' },
      { name: '社会比较', desc: '通过与外群体比较提升内群体地位' },
      { name: '内群体偏好', desc: '对本群体成员给予更积极评价' },
      { name: '外群体贬损', desc: '对外群体成员给予更消极评价' }
    ],
    applicableConditions: [
      '存在明确的群体边界',
      '群体间存在资源竞争或地位差异',
      '个体的群体身份对其自我概念重要',
      '群体间存在历史冲突或对立'
    ],
    predictionRules: [
      {
        condition: (ctx) => ctx.groupBoundaryClarity > 0.7,
        effect: '群体分化加速',
        outcome: (ctx) => ({
          description: `群体边界清晰度 ${(ctx.groupBoundaryClarity * 100).toFixed(0)}%，"我们vs他们"对立格局快速形成`,
          confidenceDelta: 0.16,
          identityStrength: 0.7,
          mechanism: '明确边界 → 社会分类激活 → 内群体认同 → 外群体排斥'
        })
      },
      {
        condition: (ctx) => ctx.resourceCompetition > 0.6,
        effect: '群体冲突升级',
        outcome: (ctx) => ({
          description: `资源竞争强度 ${(ctx.resourceCompetition * 100).toFixed(0)}%，群体间零和博弈心态增强`,
          confidenceDelta: 0.14,
          identityStrength: 0.65,
          mechanism: '资源竞争 → 地位威胁 → 群体偏见 → 冲突升级'
        })
      },
      {
        condition: (ctx) => ctx.identityThreat > 0.5,
        effect: '身份防御激活',
        outcome: (ctx) => ({
          description: `身份威胁程度 ${(ctx.identityThreat * 100).toFixed(0)}%，群体成员采取防御性行为维护认同`,
          confidenceDelta: 0.12,
          identityStrength: 0.55,
          mechanism: '身份威胁 → 自尊受损 → 身份维护 → 极端化表达'
        })
      }
    ]
  },

  dissonance: {
    id: 'dissonance',
    name: '认知失调理论',
    nameEn: 'Cognitive Dissonance Theory',
    author: '利昂·费斯廷格 (Leon Festinger)',
    year: 1957,
    summary: '当个体同时持有两种相互矛盾的认知时，会产生心理不适（失调）。为减轻失调，个体会改变态度、增加新认知或降低某一认知的重要性。',
    keyMechanisms: [
      { name: '失调感知', desc: '识别到信念与行为/现实之间的矛盾' },
      { name: '选择性接触', desc: '寻求支持已有信念的信息' },
      { name: '态度改变', desc: '调整信念以减少矛盾' },
      { name: '合理化', desc: '为矛盾行为找到可接受的解释' }
    ],
    applicableConditions: [
      '新信息与已有信念冲突',
      '行为与态度不一致',
      '决策后存在遗憾或怀疑',
      '道德困境或价值冲突'
    ],
    predictionRules: [
      {
        condition: (ctx) => ctx.beliefContradiction > 0.6,
        effect: '选择性信息接触',
        outcome: (ctx) => ({
          description: `信念矛盾程度 ${(ctx.beliefContradiction * 100).toFixed(0)}%，个体倾向于接触支持原有信念的信息`,
          confidenceDelta: 0.13,
          dissonanceLevel: 0.6,
          mechanism: '信念冲突 → 失调感 → 选择性接触 → 确认偏误'
        })
      },
      {
        condition: (ctx) => ctx.decisionCommitment > 0.7,
        effect: '承诺升级',
        outcome: (ctx) => ({
          description: `决策承诺度 ${(ctx.decisionCommitment * 100).toFixed(0)}%，即使面对反面证据也倾向于坚持原立场`,
          confidenceDelta: 0.11,
          dissonanceLevel: 0.55,
          mechanism: '高承诺 → 承认错误成本高 → 合理化 → 承诺升级'
        })
      },
      {
        condition: (ctx) => ctx.moralConflict > 0.5,
        effect: '道德脱离',
        outcome: (ctx) => ({
          description: `道德冲突程度 ${(ctx.moralConflict * 100).toFixed(0)}%，个体通过道德脱离机制减轻心理不适`,
          confidenceDelta: 0.09,
          dissonanceLevel: 0.5,
          mechanism: '道德困境 → 失调感 → 道德脱离 → 行为合理化'
        })
      }
    ]
  }
};

// 事件类型与理论匹配规则
const EVENT_THEORY_MAP = {
  consumer: ['polarization', 'cascade', 'identity'],
  social: ['spiral', 'polarization', 'identity'],
  media: ['agenda', 'spiral', 'dissonance'],
  policy: ['dissonance', 'cascade', 'spiral'],
  tech: ['polarization', 'dissonance', 'cascade'],
  celebrity: ['agenda', 'spiral', 'identity'],
  environment: ['cascade', 'identity', 'dissonance'],
  other: ['spiral', 'polarization', 'cascade']
};

// 利益相关者模板
const STAKEHOLDER_TEMPLATES = {
  consumer: [
    { role: '消费者', interest: '权益保护、产品质量', influence: 0.6, sentiment: -0.5 },
    { role: '企业', interest: '品牌声誉、市场份额', influence: 0.8, sentiment: -0.3 },
    { role: '媒体', interest: '新闻价值、公众关注', influence: 0.7, sentiment: 0.1 },
    { role: '监管部门', interest: '市场秩序、消费者保护', influence: 0.9, sentiment: -0.2 },
    { role: '竞争对手', interest: '市场份额、竞争优势', influence: 0.5, sentiment: 0.3 }
  ],
  social: [
    { role: '行动发起者', interest: '社会变革、理念传播', influence: 0.7, sentiment: 0.6 },
    { role: '支持者', interest: '认同感、归属感', influence: 0.5, sentiment: 0.4 },
    { role: '反对者', interest: '维护现状、反对变革', influence: 0.6, sentiment: -0.5 },
    { role: '旁观者', interest: '信息获取、风险规避', influence: 0.3, sentiment: 0.0 },
    { role: '决策者', interest: '社会稳定、政策效果', influence: 0.9, sentiment: -0.1 }
  ],
  media: [
    { role: '当事人', interest: '声誉、利益保护', influence: 0.5, sentiment: -0.6 },
    { role: '媒体', interest: '流量、影响力', influence: 0.8, sentiment: 0.2 },
    { role: '公众', interest: '真相、正义', influence: 0.6, sentiment: -0.3 },
    { role: '意见领袖', interest: '影响力、关注度', influence: 0.7, sentiment: 0.1 },
    { role: '广告主', interest: '品牌形象、风险规避', influence: 0.5, sentiment: -0.4 }
  ],
  policy: [
    { role: '政策制定者', interest: '政策效果、社会稳定', influence: 0.9, sentiment: 0.2 },
    { role: '受影响群体', interest: '权益保护、利益维护', influence: 0.6, sentiment: -0.4 },
    { role: '专家', interest: '专业判断、公共利益', influence: 0.7, sentiment: 0.1 },
    { role: '媒体', interest: '新闻价值、舆论引导', influence: 0.7, sentiment: 0.0 },
    { role: '企业', interest: '经营成本、合规要求', influence: 0.6, sentiment: -0.3 }
  ],
  tech: [
    { role: '科技公司', interest: '技术创新、市场份额', influence: 0.8, sentiment: 0.3 },
    { role: '用户', interest: '便利性、隐私保护', influence: 0.5, sentiment: -0.2 },
    { role: '伦理学家', interest: '道德规范、社会责任', influence: 0.6, sentiment: -0.4 },
    { role: '监管机构', interest: '公共安全、行业规范', influence: 0.8, sentiment: -0.1 },
    { role: '投资者', interest: '回报、风险控制', influence: 0.7, sentiment: 0.1 }
  ],
  celebrity: [
    { role: '当事人', interest: '声誉、职业发展', influence: 0.7, sentiment: -0.6 },
    { role: '粉丝', interest: '偶像形象、情感投射', influence: 0.5, sentiment: 0.3 },
    { role: '批评者', interest: '道德标准、公众利益', influence: 0.4, sentiment: -0.5 },
    { role: '媒体', interest: '新闻价值、流量', influence: 0.8, sentiment: 0.1 },
    { role: '品牌方', interest: '品牌形象、商业利益', influence: 0.6, sentiment: -0.4 }
  ],
  environment: [
    { role: '环保组织', interest: '环境保护、理念传播', influence: 0.7, sentiment: 0.5 },
    { role: '企业', interest: '生产成本、合规要求', influence: 0.7, sentiment: -0.3 },
    { role: '公众', interest: '生活质量、健康安全', influence: 0.5, sentiment: 0.2 },
    { role: '政府', interest: '经济发展、环境保护', influence: 0.9, sentiment: 0.0 },
    { role: '科学界', interest: '科学事实、公共教育', influence: 0.6, sentiment: 0.3 }
  ]
};

// 导出
window.THEORIES = THEORIES;
window.EVENT_THEORY_MAP = EVENT_THEORY_MAP;
window.STAKEHOLDER_TEMPLATES = STAKEHOLDER_TEMPLATES;
