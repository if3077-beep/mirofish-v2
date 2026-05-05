/**
 * MiroFish v2 - 情境分析模块
 * 负责事件解构、利益相关者识别、情境特征提取
 */

class SituationAnalyzer {
  constructor() {
    this.eventText = '';
    this.eventType = '';
    this.params = {};
    this.decomposition = {};
    this.stakeholders = [];
    this.contextFeatures = [];
    this.applicableTheories = [];
  }

  // 分析事件
  async analyze(eventText, eventType, params) {
    this.eventText = eventText;
    this.eventType = eventType;
    this.params = params;

    // 1. 事件解构
    this.decomposition = this.decomposeEvent(eventText, eventType);

    // 2. 识别利益相关者
    this.stakeholders = this.identifyStakeholders(eventType, eventText);

    // 3. 提取情境特征
    this.contextFeatures = this.extractContextFeatures(eventText, eventType, params);

    // 4. 确定适用理论
    this.applicableTheories = this.determineTheories(eventType, this.contextFeatures);

    return {
      decomposition: this.decomposition,
      stakeholders: this.stakeholders,
      contextFeatures: this.contextFeatures,
      applicableTheories: this.applicableTheories
    };
  }

  // 事件解构
  decomposeEvent(text, type) {
    const sentences = text.split(/[。！？；\n]/).filter(s => s.trim().length > 5);

    // 提取主体
    const subjectPatterns = [
      /(?:某|这个|那个)?(?:公司|品牌|企业|机构|组织|平台)/g,
      /(?:政府|部门|监管|法院)/g,
      /(?:用户|消费者|公众|民众|网友)/g
    ];

    let subjects = [];
    subjectPatterns.forEach(pattern => {
      const matches = text.match(pattern) || [];
      subjects = [...subjects, ...matches];
    });
    subjects = [...new Set(subjects)].slice(0, 5);

    // 提取行为
    const actionPatterns = /(?:发布|宣布|曝光|调查|抵制|抗议|支持|反对|批评|赞扬|回应|道歉|否认|承认)/g;
    const actions = [...new Set(text.match(actionPatterns) || [])].slice(0, 5);

    // 提取影响对象
    const impactPatterns = /(?:消费者|用户|投资者|员工|公众|行业|市场|社会)/g;
    const impacts = [...new Set(text.match(impactPatterns) || [])].slice(0, 5);

    // 事件类型描述
    const typeDescriptions = {
      consumer: '消费者权益事件',
      social: '社会运动/公众行动',
      media: '媒体事件/舆论风暴',
      policy: '政策变化/制度调整',
      tech: '科技争议/伦理讨论',
      celebrity: '名人事件/公众人物',
      environment: '环境议题/可持续发展',
      other: '一般社会事件'
    };

    return {
      title: sentences[0]?.substring(0, 50) || '未命名事件',
      type: typeDescriptions[type] || '一般事件',
      subjects: subjects.length > 0 ? subjects : ['相关方'],
      actions: actions.length > 0 ? actions : ['发生'],
      impacts: impacts.length > 0 ? impacts : ['公众'],
      timeline: this.estimateTimeline(text, params.timeSpan),
      severity: this.estimateSeverity(text, type)
    };
  }

  // 估计时间线
  estimateTimeline(text, timeSpan) {
    const days = parseInt(timeSpan) || 7;
    const phases = [];

    if (days <= 1) {
      phases.push({ day: 'Day 1', event: '事件爆发', intensity: 0.8 });
    } else if (days <= 7) {
      phases.push({ day: 'Day 1', event: '事件曝光', intensity: 0.7 });
      phases.push({ day: `Day ${Math.ceil(days * 0.3)}`, event: '媒体关注', intensity: 0.9 });
      phases.push({ day: `Day ${Math.ceil(days * 0.6)}`, event: '舆论发酵', intensity: 0.8 });
      phases.push({ day: `Day ${days}`, event: '事态发展', intensity: 0.6 });
    } else {
      phases.push({ day: 'Day 1-2', event: '事件曝光与初始反应', intensity: 0.6 });
      phases.push({ day: `Day 3-${Math.ceil(days * 0.3)}`, event: '媒体聚焦与公众关注', intensity: 0.9 });
      phases.push({ day: `Day ${Math.ceil(days * 0.3)}-${Math.ceil(days * 0.6)}`, event: '舆论分化与立场固化', intensity: 0.85 });
      phases.push({ day: `Day ${Math.ceil(days * 0.6)}-${Math.ceil(days * 0.8)}`, event: '各方博弈与应对', intensity: 0.7 });
      phases.push({ day: `Day ${Math.ceil(days * 0.8)}-${days}`, event: '事态演变与新平衡', intensity: 0.5 });
    }

    return phases;
  }

  // 估计严重程度
  estimateSeverity(text, type) {
    const severeKeywords = ['重大', '严重', '危机', '丑闻', '违法', '犯罪', '死亡', '伤害'];
    const moderateKeywords = ['争议', '质疑', '批评', '讨论', '关注'];

    const severeCount = severeKeywords.filter(k => text.includes(k)).length;
    const moderateCount = moderateKeywords.filter(k => text.includes(k)).length;

    if (severeCount >= 2) return { level: 'high', label: '高', color: '#ef4444' };
    if (severeCount >= 1 || moderateCount >= 2) return { level: 'medium', label: '中', color: '#f59e0b' };
    return { level: 'low', label: '低', color: '#10b981' };
  }

  // 识别利益相关者
  identifyStakeholders(eventType, text) {
    const template = STAKEHOLDER_TEMPLATES[eventType] || STAKEHOLDER_TEMPLATES.other;

    return template.map(s => ({
      ...s,
      textEvidence: this.findTextEvidence(text, s.role)
    }));
  }

  // 查找文本证据
  findTextEvidence(text, role) {
    const keywords = {
      '消费者': ['消费者', '用户', '客户', '买家'],
      '企业': ['公司', '企业', '品牌', '厂商'],
      '媒体': ['媒体', '记者', '报道', '新闻'],
      '监管部门': ['监管', '部门', '政府', '官方'],
      '竞争对手': ['竞争', '对手', '同行'],
      '行动发起者': ['发起', '组织', '倡导'],
      '支持者': ['支持', '拥护', '赞同'],
      '反对者': ['反对', '抵制', '批评'],
      '旁观者': ['旁观', '观望', '中立'],
      '决策者': ['决策', '领导', '主管'],
      '当事人': ['当事人', '涉事', '当事'],
      '公众': ['公众', '民众', '大众'],
      '意见领袖': ['大V', '博主', '专家', '意见领袖'],
      '广告主': ['广告', '赞助', '合作'],
      '政策制定者': ['政策', '立法', '规定'],
      '受影响群体': ['受影响', '利益相关'],
      '专家': ['专家', '学者', '研究'],
      '科技公司': ['科技', '技术', '互联网'],
      '用户': ['用户', '网民', '使用者'],
      '伦理学家': ['伦理', '道德', '价值'],
      '监管机构': ['监管', '机构', '部门'],
      '投资者': ['投资者', '股东', '资本'],
      '粉丝': ['粉丝', '追随者', '支持者'],
      '批评者': ['批评', '质疑者', '反对者'],
      '品牌方': ['品牌', '赞助商', '合作方'],
      '环保组织': ['环保', '绿色', '生态'],
      '科学界': ['科学', '研究', '学术'],
      '政府': ['政府', '官方', '当局']
    };

    const roleKeywords = keywords[role] || [role];
    const found = roleKeywords.filter(k => text.includes(k));

    return found.length > 0 ? `文本中提及: ${found.join('、')}` : '基于事件类型推断';
  }

  // 提取情境特征
  extractContextFeatures(text, type, params) {
    const features = [];

    // 基于文本内容
    if (text.includes('社交媒体') || text.includes('微博') || text.includes('微信') || text.includes('抖音')) {
      features.push({ name: '社交媒体传播', level: 'high', desc: '事件在社交媒体上快速传播', theoryRelevance: ['cascade', 'polarization'] });
    }

    if (text.includes('媒体') || text.includes('报道') || text.includes('新闻')) {
      features.push({ name: '媒体关注度', level: 'high', desc: '传统媒体大量报道', theoryRelevance: ['agenda', 'spiral'] });
    }

    if (text.includes('争议') || text.includes('对立') || text.includes('分歧')) {
      features.push({ name: '观点争议性', level: 'high', desc: '存在明显的观点对立', theoryRelevance: ['polarization', 'spiral'] });
    }

    if (text.includes('抵制') || text.includes('抗议') || text.includes('维权')) {
      features.push({ name: '集体行动倾向', level: 'medium', desc: '存在集体行动的迹象', theoryRelevance: ['cascade', 'identity'] });
    }

    if (text.includes('道德') || text.includes('伦理') || text.includes('价值')) {
      features.push({ name: '道德争议', level: 'high', desc: '涉及道德或价值判断', theoryRelevance: ['dissonance', 'identity'] });
    }

    // 基于参数
    if (params.impactScope === 'global') {
      features.push({ name: '全球化影响', level: 'high', desc: '事件影响超越国界', theoryRelevance: ['cascade', 'identity'] });
    }

    if (params.emotionalTone === 'negative') {
      features.push({ name: '负面情感基调', level: 'high', desc: '公众情绪以负面为主', theoryRelevance: ['polarization', 'spiral'] });
    }

    // 确保至少有基本特征
    if (features.length === 0) {
      features.push({ name: '社会关注度', level: 'medium', desc: '事件具有一定的社会关注度', theoryRelevance: ['agenda'] });
    }

    return features;
  }

  // 确定适用理论
  determineTheories(eventType, features) {
    // 基于事件类型的默认理论
    const baseTheories = EVENT_THEORY_MAP[eventType] || EVENT_THEORY_MAP.other;

    // 基于特征的额外理论
    const featureTheories = features.flatMap(f => f.theoryRelevance || []);

    // 合并并计算权重
    const allTheories = [...baseTheories, ...featureTheories];
    const theoryWeights = {};

    allTheories.forEach(t => {
      theoryWeights[t] = (theoryWeights[t] || 0) + 1;
    });

    // 排序并返回
    return Object.entries(theoryWeights)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([id, weight]) => ({
        ...THEORIES[id],
        weight,
        relevance: weight > 2 ? 'high' : (weight > 1 ? 'medium' : 'low')
      }));
  }
}

// 导出
window.SituationAnalyzer = SituationAnalyzer;
