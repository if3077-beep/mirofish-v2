/**
 * MiroFish v2 - 主应用逻辑
 * 协调各模块，管理应用状态和UI交互
 */

class MiroFishApp {
  constructor() {
    this.analyzer = new SituationAnalyzer();
    this.simulator = new TheorySimulator();
    this.currentStep = 1;
    this.analysisResult = null;
    this.simulationResult = null;

    this.init();
  }

  init() {
    this.setupTabs();
    this.setupPresets();
    this.setupEventListeners();
    this.setupTheoryTags();
    console.log('🐟 MiroFish v2 已初始化');
  }

  // 标签页切换
  setupTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`${tab}Tab`).classList.add('active');
        window.audioSystem?.play('click');
      });
    });
  }

  // 预设场景
  setupPresets() {
    const presets = {
      consumer: {
        text: '某知名奶茶品牌被曝使用过期原料，视频在抖音获得千万播放。消费者发起"不买XX"行动，多家媒体跟进报道，品牌官方微博评论区被愤怒网友占领。',
        type: 'consumer',
        params: { impactScope: 'national', timeSpan: '7', emotionalTone: 'negative' }
      },
      media: {
        text: '某明星被曝学术造假，相关话题连续三天占据微博热搜榜首。粉丝与路人激烈对骂，多家官媒发表评论，当事人保持沉默。',
        type: 'celebrity',
        params: { impactScope: 'national', timeSpan: '14', emotionalTone: 'negative' }
      },
      policy: {
        text: '教育部发布新规：中小学生每天体育活动时间不少于2小时。家长群体反应两极分化，有人支持增强体质，有人担心影响学业。学校面临执行难题。',
        type: 'policy',
        params: { impactScope: 'national', timeSpan: '30', emotionalTone: 'mixed' }
      },
      tech: {
        text: '某AI公司发布能生成逼真视频的新技术。一方面被赞技术突破，另一方面引发深度伪造担忧。伦理学家呼吁监管，创作者看到新机遇。',
        type: 'tech',
        params: { impactScope: 'global', timeSpan: '14', emotionalTone: 'mixed' }
      },
      environment: {
        text: '某沿海城市宣布禁止一次性塑料制品。环保组织大力支持，餐饮行业叫苦不迭。市民意见不一，有人自觉环保，有人觉得不便。',
        type: 'environment',
        params: { impactScope: 'local', timeSpan: '30', emotionalTone: 'mixed' }
      },
      social: {
        text: '某小区业主因物业费涨价发起维权，与物业公司对峙。部分业主支持维权，部分业主担心影响房价。事件在业主群发酵，引发线上线下联动。',
        type: 'social',
        params: { impactScope: 'local', timeSpan: '7', emotionalTone: 'negative' }
      }
    };

    document.querySelectorAll('.preset-card').forEach(card => {
      card.addEventListener('click', () => {
        const preset = presets[card.dataset.preset];
        if (preset) {
          document.getElementById('eventInput').value = preset.text;
          document.getElementById('eventType').value = preset.type;
          document.getElementById('impactScope').value = preset.params.impactScope;
          document.getElementById('timeSpan').value = preset.params.timeSpan;
          document.getElementById('emotionalTone').value = preset.params.emotionalTone;

          document.querySelectorAll('.preset-card').forEach(c => c.classList.remove('selected'));
          card.classList.add('selected');
          window.audioSystem?.play('click');
        }
      });
    });
  }

  // 理论标签点击
  setupTheoryTags() {
    document.querySelectorAll('.theory-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        const theoryId = tag.dataset.theory;
        const theory = THEORIES[theoryId];
        if (theory) {
          this.showTheoryModal(theory);
        }
      });
    });
  }

  // 显示理论说明弹窗
  showTheoryModal(theory) {
    document.getElementById('modalTitle').textContent = `${theory.name} (${theory.nameEn})`;
    document.getElementById('modalBody').innerHTML = `
      <p class="modal-author">${theory.author}，${theory.year}年</p>
      <p class="modal-summary">${theory.summary}</p>
      <h4>核心机制</h4>
      <ul>
        ${theory.keyMechanisms.map(m => `<li><strong>${m.name}</strong>：${m.desc}</li>`).join('')}
      </ul>
      <h4>适用条件</h4>
      <ul>
        ${theory.applicableConditions.map(c => `<li>${c}</li>`).join('')}
      </ul>
    `;
    document.getElementById('theoryModal').classList.add('active');
    window.audioSystem?.play('expand');
  }

  // 事件监听
  setupEventListeners() {
    // 关闭弹窗
    document.getElementById('closeModal').addEventListener('click', () => {
      document.getElementById('theoryModal').classList.remove('active');
    });

    // 开始分析
    document.getElementById('startAnalysis').addEventListener('click', () => this.startAnalysis());

    // 返回按钮
    document.getElementById('backToStep1').addEventListener('click', () => this.goToStep(1));
    document.getElementById('backToStep2').addEventListener('click', () => this.goToStep(2));
    document.getElementById('backToStep3').addEventListener('click', () => this.goToStep(3));

    // 开始推演
    document.getElementById('startSimulation').addEventListener('click', () => this.startSimulation());

    // 推演控制
    document.getElementById('pauseSim').addEventListener('click', () => this.togglePause());
    document.getElementById('speedUp').addEventListener('click', () => this.cycleSpeed());
    document.getElementById('resetSim').addEventListener('click', () => this.resetSimulation());

    // 查看深度解析
    document.getElementById('viewDeepAnalysis').addEventListener('click', () => this.showDeepAnalysis());

    // 导出报告
    document.getElementById('exportReport').addEventListener('click', () => this.exportReport());

    // 新分析
    document.getElementById('newAnalysis').addEventListener('click', () => this.newAnalysis());
  }

  // 步骤切换
  goToStep(step) {
    document.querySelectorAll('.step-section').forEach(s => s.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');

    document.querySelectorAll('.step').forEach(s => {
      const sn = parseInt(s.dataset.step);
      s.classList.remove('active', 'completed');
      if (sn === step) s.classList.add('active');
      if (sn < step) s.classList.add('completed');
    });

    document.querySelectorAll('.step-connector').forEach((c, i) => {
      c.classList.toggle('active', i < step - 1);
    });

    this.currentStep = step;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.audioSystem?.play('transition');
  }

  // 开始情境分析
  async startAnalysis() {
    const eventText = document.getElementById('eventInput').value.trim();
    if (!eventText) {
      window.audioSystem?.play('warning');
      alert('请输入事件描述');
      return;
    }

    const eventType = document.getElementById('eventType').value;
    const params = {
      impactScope: document.getElementById('impactScope').value,
      timeSpan: document.getElementById('timeSpan').value,
      emotionalTone: document.getElementById('emotionalTone').value
    };

    this.showLoading('正在分析情境...');
    window.audioSystem?.play('scan');

    await this.delay(300);
    await this.updateLoadingProgress(30, '正在解构事件...');
    await this.delay(500);

    this.analysisResult = await this.analyzer.analyze(eventText, eventType, params);

    await this.updateLoadingProgress(60, '正在识别利益相关者...');
    await this.delay(400);

    await this.updateLoadingProgress(80, '正在匹配理论框架...');
    await this.delay(300);

    await this.updateLoadingProgress(100, '分析完成');
    await this.delay(200);

    this.hideLoading();
    this.renderAnalysisResult();
    this.goToStep(2);
    window.audioSystem?.play('complete');
  }

  // 渲染分析结果
  renderAnalysisResult() {
    const r = this.analysisResult;

    // 事件解构
    document.getElementById('eventDecomposition').innerHTML = `
      <div class="decomp-item"><span class="decomp-label">事件标题</span><span class="decomp-value">${r.decomposition.title}</span></div>
      <div class="decomp-item"><span class="decomp-label">事件类型</span><span class="decomp-value">${r.decomposition.type}</span></div>
      <div class="decomp-item"><span class="decomp-label">严重程度</span><span class="decomp-value" style="color:${r.decomposition.severity.color}">${r.decomposition.severity.label}</span></div>
      <div class="decomp-item"><span class="decomp-label">主要主体</span><span class="decomp-value">${r.decomposition.subjects.join('、')}</span></div>
      <div class="decomp-item"><span class="decomp-label">关键行为</span><span class="decomp-value">${r.decomposition.actions.join('、')}</span></div>
      <div class="decomp-item"><span class="decomp-label">影响对象</span><span class="decomp-value">${r.decomposition.impacts.join('、')}</span></div>
    `;

    // 利益相关者
    document.getElementById('stakeholders').innerHTML = r.stakeholders.map(s => `
      <div class="stakeholder-card">
        <div class="stakeholder-role">${s.role}</div>
        <div class="stakeholder-interest">${s.interest}</div>
        <div class="stakeholder-bars">
          <div class="bar-item">
            <span>影响力</span>
            <div class="bar"><div class="bar-fill" style="width:${s.influence * 100}%"></div></div>
          </div>
          <div class="bar-item">
            <span>情感</span>
            <div class="bar"><div class="bar-fill ${s.sentiment > 0 ? 'positive' : 'negative'}" style="width:${Math.abs(s.sentiment) * 100}%"></div></div>
          </div>
        </div>
        <div class="stakeholder-evidence">${s.textEvidence}</div>
      </div>
    `).join('');

    // 情境特征
    document.getElementById('contextFeatures').innerHTML = r.contextFeatures.map(f => `
      <div class="feature-item">
        <span class="feature-level ${f.level}">${f.level === 'high' ? '高' : '中'}</span>
        <span class="feature-name">${f.name}</span>
        <span class="feature-desc">${f.desc}</span>
      </div>
    `).join('');

    // 适用理论
    document.getElementById('applicableTheories').innerHTML = r.applicableTheories.map(t => `
      <div class="theory-card" data-theory="${t.id}">
        <div class="theory-header">
          <span class="theory-name">${t.name}</span>
          <span class="theory-relevance ${t.relevance}">${t.relevance === 'high' ? '高度相关' : '中度相关'}</span>
        </div>
        <div class="theory-author">${t.author}</div>
        <div class="theory-summary">${t.summary.substring(0, 100)}...</div>
      </div>
    `).join('');

    // 绑定理论卡片点击
    document.querySelectorAll('.theory-card').forEach(card => {
      card.addEventListener('click', () => {
        const theoryId = card.dataset.theory;
        if (THEORIES[theoryId]) {
          this.showTheoryModal(THEORIES[theoryId]);
        }
      });
    });
  }

  // 开始推演
  async startSimulation() {
    const params = {
      impactScope: document.getElementById('impactScope').value,
      timeSpan: document.getElementById('timeSpan').value,
      emotionalTone: document.getElementById('emotionalTone').value
    };

    this.simulator.init(this.analysisResult, params);
    this.goToStep(3);

    // 更新时间线标签
    document.getElementById('timelineEnd').textContent = `Day ${params.timeSpan}`;

    // 开始推演
    await this.simulator.start(
      (day, state, result) => this.onSimulationUpdate(day, state, result),
      (result) => this.onSimulationComplete(result)
    );
  }

  // 推演更新回调
  onSimulationUpdate(day, state, result) {
    // 更新时间线
    const progress = (day / this.simulator.totalDays) * 100;
    document.getElementById('timelineProgress').style.width = `${progress}%`;
    document.querySelector('.status-text').textContent = `Day ${day}`;

    // 更新指标
    document.getElementById('publicOpinion').textContent = `${Math.round(state.publicAttention * 100)}%`;
    document.getElementById('polarization').textContent = `${Math.round(state.polarization * 100)}%`;
    document.getElementById('silenceEffect').textContent = `${Math.round(state.silenceEffect * 100)}%`;
    document.getElementById('cascadeStrength').textContent = `${Math.round(state.cascadeStrength * 100)}%`;

    // 更新日志
    const logEl = document.getElementById('simLog');
    result.events.forEach(event => {
      const entry = document.createElement('div');
      entry.className = 'log-entry';
      entry.innerHTML = `<span class="log-day">Day ${day}</span> ${event}`;
      logEl.appendChild(entry);
    });
    logEl.scrollTop = logEl.scrollHeight;

    // 更新理论面板
    this.updateTheoryPanels(state);
  }

  // 更新理论面板
  updateTheoryPanels(state) {
    const panels = document.getElementById('theoryPanels');
    panels.innerHTML = this.simulator.theories.map(t => {
      const theoryDef = THEORIES[t.id];
      const contribution = this.simulator.getTheoryContribution(t.id);
      return `
        <div class="theory-panel">
          <div class="theory-panel-header">
            <span class="theory-panel-name">${theoryDef.name}</span>
            <span class="theory-panel-badge">${t.relevance === 'high' ? '主导' : '辅助'}</span>
          </div>
          <div class="theory-panel-contribution">${contribution}</div>
        </div>
      `;
    }).join('');
  }

  // 推演完成
  onSimulationComplete(result) {
    document.querySelector('.status-text').textContent = '推演完成';
    document.querySelector('.status-dot').style.background = '#10b981';
    document.querySelector('.status-dot').style.animation = 'none';

    this.simulationResult = result;
    window.audioSystem?.play('complete');
  }

  // 暂停/继续
  togglePause() {
    const isRunning = this.simulator.togglePause();
    document.getElementById('pauseSim').textContent = isRunning ? '⏸' : '▶';
    window.audioSystem?.play(isRunning ? 'expand' : 'collapse');
  }

  // 加速
  cycleSpeed() {
    const speed = this.simulator.cycleSpeed();
    document.getElementById('speedUp').textContent = `${speed}x`;
    window.audioSystem?.play('click');
  }

  // 重置
  resetSimulation() {
    this.simulator.reset();
    document.getElementById('pauseSim').textContent = '⏸';
    document.getElementById('speedUp').textContent = '1x';
    document.getElementById('timelineProgress').style.width = '0%';
    document.getElementById('simLog').innerHTML = '';
    document.querySelector('.status-text').textContent = '推演中';
    document.querySelector('.status-dot').style.background = '#10b981';
    document.querySelector('.status-dot').style.animation = 'pulse 2s infinite';
    window.audioSystem?.play('click');
  }

  // 显示深度解析
  showDeepAnalysis() {
    if (!this.simulator.currentDay) {
      window.audioSystem?.play('warning');
      alert('请先完成推演');
      return;
    }

    this.goToStep(4);
    this.renderDeepAnalysis();
    window.audioSystem?.play('scan');
  }

  // 渲染深度解析
  renderDeepAnalysis() {
    const verdict = this.simulator.generateVerdict();
    const theoryChain = this.simulator.generateTheoryChain();
    const turningPoints = this.simulator.generateTurningPoints();
    const scenarios = this.simulator.generateScenarios();

    // 预测结论
    document.getElementById('verdictCard').innerHTML = `
      <div class="verdict-text">${verdict.conclusion}</div>
      <div class="verdict-narrative">主导叙事：${verdict.dominantNarrative}</div>
      <div class="verdict-metrics">
        <div class="vm-item"><span>公众关注度</span><strong>${verdict.finalMetrics.publicAttention}%</strong></div>
        <div class="vm-item"><span>群体极化</span><strong>${verdict.finalMetrics.polarization}%</strong></div>
        <div class="vm-item"><span>沉默效应</span><strong>${verdict.finalMetrics.silenceEffect}%</strong></div>
        <div class="vm-item"><span>级联强度</span><strong>${verdict.finalMetrics.cascadeStrength}%</strong></div>
      </div>
    `;

    // 置信度
    let confCurrent = 0;
    const confInterval = setInterval(() => {
      confCurrent += 1;
      if (confCurrent >= verdict.confidence) {
        confCurrent = verdict.confidence;
        clearInterval(confInterval);
      }
      document.getElementById('confidenceFill').style.width = `${confCurrent}%`;
      document.getElementById('confidenceValue').textContent = `${confCurrent}%`;
    }, 30);

    // 理论分析链
    document.getElementById('theoryChain').innerHTML = theoryChain.map((tc, i) => `
      <div class="chain-node">
        <div class="chain-connector ${i > 0 ? 'active' : ''}"></div>
        <div class="chain-card">
          <div class="chain-theory">${tc.theory}</div>
          <div class="chain-author">${tc.author}</div>
          <div class="chain-mechanism"><strong>核心机制：</strong>${tc.mechanism}</div>
          <div class="chain-application"><strong>在本事件中的应用：</strong>${tc.application}</div>
          ${tc.steps.length > 0 ? `
            <div class="chain-steps">
              <strong>推演过程：</strong>
              ${tc.steps.map(s => `<div class="chain-step-item">Day ${s.day}: ${s.events.join('; ')}</div>`).join('')}
            </div>
          ` : ''}
        </div>
      </div>
    `).join('');

    // 因果关系图
    this.drawCausalGraph(verdict, theoryChain);

    // 群体行为预测
    document.getElementById('behaviorPrediction').innerHTML = this.generateBehaviorPrediction(verdict);

    // 关键转折点
    document.getElementById('turningPoints').innerHTML = turningPoints.length > 0
      ? turningPoints.map(tp => `
        <div class="turning-point ${tp.significance}">
          <span class="tp-day">Day ${tp.day}</span>
          <span class="tp-desc">${tp.desc}</span>
          <span class="tp-significance">${tp.significance === 'high' ? '高' : '中'}影响</span>
        </div>
      `).join('')
      : '<div class="no-turning-points">推演过程中未出现显著转折点</div>';

    // 情景分析
    document.getElementById('scenarios').innerHTML = scenarios.map(s => `
      <div class="scenario-card">
        <div class="scenario-header">
          <span class="scenario-name">${s.name}</span>
          <span class="scenario-probability">${s.probability}</span>
        </div>
        <div class="scenario-desc">${s.desc}</div>
        <div class="scenario-factors">${s.factors.map(f => `<span class="factor-tag">${f}</span>`).join('')}</div>
      </div>
    `).join('');

    // 理论引用
    document.getElementById('references').innerHTML = this.simulator.theories.map(t => {
      const theory = THEORIES[t.id];
      return `
        <div class="reference-item">
          <div class="ref-theory">${theory.name} (${theory.nameEn})</div>
          <div class="ref-author">${theory.author}，${theory.year}</div>
          <div class="ref-summary">${theory.summary}</div>
        </div>
      `;
    }).join('');
  }

  // 绘制因果图
  drawCausalGraph(verdict, theoryChain) {
    const canvas = document.getElementById('causalGraph');
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // 背景
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, w, h);

    // 绘制因果链
    const nodes = [
      { x: 100, y: 80, label: '事件触发', color: '#3b82f6' },
      { x: 300, y: 60, label: '媒体议程设置', color: '#8b5cf6' },
      { x: 300, y: 140, label: '社交媒体传播', color: '#8b5cf6' },
      { x: 500, y: 80, label: '意见气候形成', color: '#f59e0b' },
      { x: 500, y: 180, label: '群体极化', color: '#ef4444' },
      { x: 700, y: 80, label: '沉默螺旋', color: '#f59e0b' },
      { x: 700, y: 180, label: '信息级联', color: '#ef4444' },
      { x: 700, y: 280, label: '集体行动', color: '#ef4444' },
      { x: 400, y: 350, label: '最终态势', color: '#10b981' }
    ];

    const edges = [
      [0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [4, 6], [6, 7], [5, 8], [7, 8]
    ];

    // 绘制边
    edges.forEach(([from, to]) => {
      ctx.beginPath();
      ctx.moveTo(nodes[from].x, nodes[from].y);
      ctx.lineTo(nodes[to].x, nodes[to].y);
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 2;
      ctx.stroke();

      // 箭头
      const angle = Math.atan2(nodes[to].y - nodes[from].y, nodes[to].x - nodes[from].x);
      const midX = (nodes[from].x + nodes[to].x) / 2;
      const midY = (nodes[from].y + nodes[to].y) / 2;
      ctx.beginPath();
      ctx.moveTo(midX, midY);
      ctx.lineTo(midX - 10 * Math.cos(angle - 0.5), midY - 10 * Math.sin(angle - 0.5));
      ctx.moveTo(midX, midY);
      ctx.lineTo(midX - 10 * Math.cos(angle + 0.5), midY - 10 * Math.sin(angle + 0.5));
      ctx.strokeStyle = '#6b7280';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // 绘制节点
    nodes.forEach(node => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 25, 0, Math.PI * 2);
      ctx.fillStyle = node.color + '33';
      ctx.fill();
      ctx.strokeStyle = node.color;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#e2e8f0';
      ctx.font = '11px "Noto Sans SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.label, node.x, node.y);
    });
  }

  // 生成群体行为预测
  generateBehaviorPrediction(verdict) {
    const m = verdict.finalMetrics;
    const predictions = [];

    if (m.polarization > 60) {
      predictions.push({ icon: '⚔️', title: '群体对立', desc: '社会群体分化为对立阵营，理性对话空间缩小' });
    }
    if (m.silenceEffect > 50) {
      predictions.push({ icon: '🤐', title: '意见沉默', desc: '少数派选择沉默，表面共识掩盖真实分歧' });
    }
    if (m.cascadeStrength > 60) {
      predictions.push({ icon: '🌊', title: '行为传染', desc: '从众行为快速扩散，但存在突然反转风险' });
    }
    if (m.publicAttention > 70) {
      predictions.push({ icon: '👁️', title: '高度关注', desc: '公众持续关注，议题长期占据议程' });
    }

    if (predictions.length === 0) {
      predictions.push({ icon: '📊', title: '平稳发展', desc: '事态在可控范围内，社会讨论趋于理性' });
    }

    return predictions.map(p => `
      <div class="behavior-item">
        <div class="behavior-icon">${p.icon}</div>
        <div class="behavior-info">
          <div class="behavior-title">${p.title}</div>
          <div class="behavior-desc">${p.desc}</div>
        </div>
      </div>
    `).join('');
  }

  // 导出报告
  exportReport() {
    const verdict = this.simulator.generateVerdict();
    const report = {
      timestamp: new Date().toISOString(),
      event: document.getElementById('eventInput').value,
      analysis: this.analysisResult,
      simulation: this.simulator.getResult(),
      verdict,
      theoryChain: this.simulator.generateTheoryChain(),
      turningPoints: this.simulator.generateTurningPoints(),
      scenarios: this.simulator.generateScenarios()
    };

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mirofish-report-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);

    window.audioSystem?.play('success');
  }

  // 新分析
  newAnalysis() {
    document.getElementById('eventInput').value = '';
    document.querySelectorAll('.preset-card').forEach(c => c.classList.remove('selected'));
    this.analysisResult = null;
    this.simulationResult = null;
    this.simulator.reset();
    this.goToStep(1);
    window.audioSystem?.play('transition');
  }

  // 加载动画
  showLoading(text) {
    document.getElementById('loadingText').textContent = text;
    document.getElementById('loadingOverlay').classList.add('active');
  }

  async updateLoadingProgress(percent, text) {
    document.getElementById('progressBar').style.width = `${percent}%`;
    document.getElementById('loadingText').textContent = text;
  }

  hideLoading() {
    document.getElementById('loadingOverlay').classList.remove('active');
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  window.app = new MiroFishApp();
});
