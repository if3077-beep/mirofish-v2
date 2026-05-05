/**
 * MiroFish v2 - 理论推演模拟器
 * 基于社会学/心理学理论进行多轮状态推演
 */

class TheorySimulator {
  constructor() {
    this.state = {};
    this.history = [];
    this.theories = [];
    this.currentDay = 0;
    this.totalDays = 7;
    this.isRunning = false;
    this.speed = 1;
    this.onUpdate = null;
    this.onComplete = null;
  }

  // 初始化推演
  init(analysisResult, params) {
    this.totalDays = parseInt(params.timeSpan) || 7;
    this.theories = analysisResult.applicableTheories;

    // 初始状态
    this.state = {
      publicAttention: 0.3 + Math.random() * 0.2,      // 公众关注度
      polarization: 0.2 + Math.random() * 0.15,         // 群体极化度
      silenceEffect: 0.1 + Math.random() * 0.1,         // 沉默螺旋效应
      cascadeStrength: 0.2 + Math.random() * 0.15,      // 信息级联强度
      agendaPower: 0.3 + Math.random() * 0.2,           // 议程设置力
      identityStrength: 0.2 + Math.random() * 0.1,      // 社会认同强度
      dissonanceLevel: 0.15 + Math.random() * 0.1,      // 认知失调水平

      // 派生指标
      dominantNarrative: '',                              // 主导叙事
      minorityVoice: 0.5,                                 // 少数派声音
      mediaInfluence: 0.5,                                // 媒体影响力
      socialCohesion: 0.5,                                // 社会凝聚力
      actionLikelihood: 0.3                               // 集体行动可能性
    };

    // 根据事件参数调整初始状态
    this.adjustInitialState(params);

    this.history = [{ day: 0, state: { ...this.state }, events: ['推演开始'] }];
    this.currentDay = 0;
  }

  // 根据参数调整初始状态
  adjustInitialState(params) {
    // 情感基调影响
    if (params.emotionalTone === 'negative') {
      this.state.polarization += 0.1;
      this.state.publicAttention += 0.15;
    } else if (params.emotionalTone === 'positive') {
      this.state.socialCohesion += 0.1;
      this.state.polarization -= 0.05;
    }

    // 影响范围
    if (params.impactScope === 'global') {
      this.state.publicAttention += 0.1;
      this.state.mediaInfluence += 0.15;
    } else if (params.impactScope === 'local') {
      this.state.publicAttention -= 0.1;
      this.state.mediaInfluence -= 0.1;
    }

    // 归一化
    Object.keys(this.state).forEach(key => {
      if (typeof this.state[key] === 'number') {
        this.state[key] = Math.max(0, Math.min(1, this.state[key]));
      }
    });
  }

  // 运行一步推演
  step() {
    this.currentDay++;
    const events = [];
    const effects = [];

    // 应用每个理论的规则
    this.theories.forEach(theory => {
      const theoryDef = THEORIES[theory.id];
      if (!theoryDef) return;

      theoryDef.predictionRules.forEach(rule => {
        if (rule.condition(this.state)) {
          const outcome = rule.outcome(this.state);

          events.push(`[${theoryDef.name}] ${rule.effect}: ${outcome.description}`);
          effects.push({
            theory: theoryDef.name,
            mechanism: outcome.mechanism,
            confidence: outcome.confidenceDelta
          });

          // 应用效果到状态
          this.applyEffects(theory.id, outcome);
        }
      });
    });

    // 状态自然演化
    this.naturalEvolution();

    // 计算派生指标
    this.calculateDerivedMetrics();

    // 记录历史
    this.history.push({
      day: this.currentDay,
      state: { ...this.state },
      events,
      effects
    });

    return { events, effects };
  }

  // 应用理论效果
  applyEffects(theoryId, outcome) {
    switch (theoryId) {
      case 'spiral':
        this.state.silenceEffect += (outcome.silenceRate || 0) * 0.15;
        this.state.minorityVoice -= (outcome.silenceRate || 0) * 0.1;
        break;
      case 'polarization':
        this.state.polarization += (outcome.polarizationRate || 0) * 0.12;
        this.state.socialCohesion -= (outcome.polarizationRate || 0) * 0.08;
        break;
      case 'agenda':
        this.state.agendaPower += (outcome.agendaPower || 0) * 0.1;
        this.state.mediaInfluence += (outcome.agendaPower || 0) * 0.08;
        this.state.publicAttention += 0.05;
        break;
      case 'cascade':
        this.state.cascadeStrength += (outcome.cascadeStrength || 0) * 0.12;
        this.state.actionLikelihood += (outcome.cascadeStrength || 0) * 0.1;
        break;
      case 'identity':
        this.state.identityStrength += (outcome.identityStrength || 0) * 0.1;
        this.state.polarization += (outcome.identityStrength || 0) * 0.06;
        break;
      case 'dissonance':
        this.state.dissonanceLevel += (outcome.dissonanceLevel || 0) * 0.08;
        break;
    }

    // 归一化
    Object.keys(this.state).forEach(key => {
      if (typeof this.state[key] === 'number') {
        this.state[key] = Math.max(0, Math.min(1, this.state[key]));
      }
    });
  }

  // 状态自然演化
  naturalEvolution() {
    // 公众关注度自然衰减（注意力疲劳）
    if (this.currentDay > this.totalDays * 0.5) {
      this.state.publicAttention *= 0.95;
    }

    // 极化有自我强化倾向
    if (this.state.polarization > 0.5) {
      this.state.polarization += 0.02;
    }

    // 沉默螺旋有累积效应
    if (this.state.silenceEffect > 0.4) {
      this.state.silenceEffect += 0.03;
    }

    // 社会凝聚力在极化下下降
    if (this.state.polarization > 0.6) {
      this.state.socialCohesion -= 0.02;
    }

    // 集体行动可能性受多个因素影响
    this.state.actionLikelihood =
      (this.state.cascadeStrength * 0.3 +
       this.state.identityStrength * 0.3 +
       this.state.polarization * 0.2 +
       (1 - this.state.silenceEffect) * 0.2) * 0.8;
  }

  // 计算派生指标
  calculateDerivedMetrics() {
    // 确定主导叙事
    if (this.state.polarization > 0.6) {
      this.state.dominantNarrative = '对立叙事主导';
    } else if (this.state.agendaPower > 0.6) {
      this.state.dominantNarrative = '媒体框架主导';
    } else if (this.state.identityStrength > 0.6) {
      this.state.dominantNarrative = '群体认同主导';
    } else {
      this.state.dominantNarrative = '多元叙事并存';
    }
  }

  // 开始自动推演
  async start(onUpdate, onComplete) {
    this.isRunning = true;
    this.onUpdate = onUpdate;
    this.onComplete = onComplete;

    while (this.isRunning && this.currentDay < this.totalDays) {
      await this.delay(1500 / this.speed);

      if (!this.isRunning) break;

      const result = this.step();

      if (this.onUpdate) {
        this.onUpdate(this.currentDay, this.state, result);
      }
    }

    if (this.currentDay >= this.totalDays) {
      this.isRunning = false;
      if (this.onComplete) {
        this.onComplete(this.getResult());
      }
    }
  }

  // 暂停/继续
  togglePause() {
    this.isRunning = !this.isRunning;
    if (this.isRunning) {
      this.start(this.onUpdate, this.onComplete);
    }
    return this.isRunning;
  }

  // 加速
  cycleSpeed() {
    const speeds = [1, 2, 4, 8];
    const idx = speeds.indexOf(this.speed);
    this.speed = speeds[(idx + 1) % speeds.length];
    return this.speed;
  }

  // 重置
  reset() {
    this.isRunning = false;
    this.currentDay = 0;
    this.speed = 1;
    this.history = [];
  }

  // 获取结果
  getResult() {
    return {
      finalState: { ...this.state },
      history: this.history,
      totalDays: this.totalDays,
      theories: this.theories
    };
  }

  // 生成预测结论
  generateVerdict() {
    const s = this.state;
    const theories = this.theories;

    let conclusion = '';
    let confidence = 0;

    // 基于最终状态生成结论
    if (s.polarization > 0.7) {
      conclusion = '预测：舆论将呈现高度极化态势，群体对立严重，理性讨论空间被压缩。';
      confidence = 75 + s.polarization * 15;
    } else if (s.silenceEffect > 0.6) {
      conclusion = '预测：沉默螺旋效应显著，少数派声音被压制，表面共识可能掩盖真实分歧。';
      confidence = 70 + s.silenceEffect * 15;
    } else if (s.cascadeStrength > 0.7) {
      conclusion = '预测：信息级联效应强，从众行为将快速扩散，但存在突然反转的脆弱性。';
      confidence = 65 + s.cascadeStrength * 20;
    } else if (s.actionLikelihood > 0.6) {
      conclusion = '预测：集体行动可能性较高，社会动员能力强，需关注线下行动风险。';
      confidence = 60 + s.actionLikelihood * 20;
    } else {
      conclusion = '预测：事态将平稳发展，多元观点并存，社会讨论趋于理性。';
      confidence = 55 + (1 - s.polarization) * 20;
    }

    // 理论贡献
    const theoryContributions = theories.map(t => ({
      theory: t.name,
      contribution: this.getTheoryContribution(t.id)
    }));

    return {
      conclusion,
      confidence: Math.min(95, Math.round(confidence)),
      finalMetrics: {
        publicAttention: Math.round(s.publicAttention * 100),
        polarization: Math.round(s.polarization * 100),
        silenceEffect: Math.round(s.silenceEffect * 100),
        cascadeStrength: Math.round(s.cascadeStrength * 100),
        actionLikelihood: Math.round(s.actionLikelihood * 100)
      },
      theoryContributions,
      dominantNarrative: s.dominantNarrative
    };
  }

  // 获取理论贡献
  getTheoryContribution(theoryId) {
    const s = this.state;
    switch (theoryId) {
      case 'spiral':
        return `沉默螺旋效应强度 ${Math.round(s.silenceEffect * 100)}%，少数派表达意愿下降`;
      case 'polarization':
        return `群体极化度 ${Math.round(s.polarization * 100)}%，观点向极端移动`;
      case 'agenda':
        return `议程设置力 ${Math.round(s.agendaPower * 100)}%，媒体框架影响公众认知`;
      case 'cascade':
        return `信息级联强度 ${Math.round(s.cascadeStrength * 100)}%，从众行为扩散`;
      case 'identity':
        return `社会认同强度 ${Math.round(s.identityStrength * 100)}%，群体边界强化`;
      case 'dissonance':
        return `认知失调水平 ${Math.round(s.dissonanceLevel * 100)}%，选择性信息接触增加`;
      default:
        return '';
    }
  }

  // 生成理论分析链
  generateTheoryChain() {
    return this.theories.map(theory => {
      const theoryDef = THEORIES[theory.id];
      const contribution = this.getTheoryContribution(theory.id);

      return {
        theory: theoryDef.name,
        author: theoryDef.author,
        mechanism: theoryDef.keyMechanisms[0]?.desc || '',
        application: contribution,
        steps: this.getTheorySteps(theory.id)
      };
    });
  }

  // 获取理论应用步骤
  getTheorySteps(theoryId) {
    const history = this.history;
    const steps = [];

    history.forEach((h, i) => {
      if (i === 0) return;
      const relevantEvents = h.events.filter(e => {
        const theoryName = THEORIES[theoryId]?.name;
        return e.includes(theoryName);
      });
      if (relevantEvents.length > 0) {
        steps.push({
          day: h.day,
          events: relevantEvents
        });
      }
    });

    return steps;
  }

  // 生成关键转折点
  generateTurningPoints() {
    const turningPoints = [];
    const history = this.history;

    for (let i = 1; i < history.length; i++) {
      const prev = history[i - 1].state;
      const curr = history[i].state;

      // 检测显著变化
      if (curr.polarization - prev.polarization > 0.1) {
        turningPoints.push({
          day: history[i].day,
          type: 'polarization_surge',
          desc: `群体极化度突增 ${Math.round((curr.polarization - prev.polarization) * 100)}%`,
          significance: 'high'
        });
      }

      if (curr.silenceEffect - prev.silenceEffect > 0.1) {
        turningPoints.push({
          day: history[i].day,
          type: 'silence_deepening',
          desc: `沉默螺旋效应显著增强`,
          significance: 'medium'
        });
      }

      if (curr.actionLikelihood > 0.6 && prev.actionLikelihood <= 0.6) {
        turningPoints.push({
          day: history[i].day,
          type: 'action_threshold',
          desc: `集体行动可能性突破阈值`,
          significance: 'high'
        });
      }
    }

    return turningPoints;
  }

  // 生成情景分析
  generateScenarios() {
    const s = this.state;

    return [
      {
        name: '最可能情景',
        probability: `${50 + Math.round(s.polarization * 20)}%`,
        desc: this.getMostLikelyScenario(),
        factors: ['当前趋势延续', '无重大外部干预']
      },
      {
        name: '乐观情景',
        probability: `${20 + Math.round((1 - s.polarization) * 15)}%`,
        desc: this.getOptimisticScenario(),
        factors: ['理性声音增加', '有效调解介入']
      },
      {
        name: '悲观情景',
        probability: `${15 + Math.round(s.polarization * 15)}%`,
        desc: this.getPessimisticScenario(),
        factors: ['极化持续加剧', '外部因素刺激']
      }
    ];
  }

  getMostLikelyScenario() {
    const s = this.state;
    if (s.polarization > 0.6) return '舆论持续分化，各方立场固化，短期内难以达成共识。';
    if (s.cascadeStrength > 0.6) return '从众行为继续扩散，但随着信息充分，级联可能反转。';
    return '事态平稳发展，公众关注度逐渐下降，进入新的平衡状态。';
  }

  getOptimisticScenario() {
    return '理性讨论增加，各方愿意对话，逐步形成建设性共识，社会凝聚力恢复。';
  }

  getPessimisticScenario() {
    const s = this.state;
    if (s.actionLikelihood > 0.5) return '集体行动爆发，线上线下联动，事态升级为社会危机。';
    return '极化持续加剧，社会撕裂加深，长期影响社会信任和凝聚力。';
  }

  // 延迟
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// 导出
window.TheorySimulator = TheorySimulator;
