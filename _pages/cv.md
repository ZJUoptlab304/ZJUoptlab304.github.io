---
layout: archive
title: "导师简介"
permalink: /cv/
lang: zh
author_profile: true
---
{% assign m = site.data.scholar_metrics %}
{% assign pub_total = 0 %}
{% for g in site.data.publications.groups %}{% assign pub_total = pub_total | plus: g.items.size %}{% endfor %}

<div class="cv-hero">
  <div class="cv-hero__main">
    <p class="cv-hero__lead">汪凯巍，浙江大学光电科学与工程学院教授，博士生导师，国家光学仪器工程技术研究中心副主任。</p>
  </div>
  <a class="cv-hero__link" href="http://opt.zju.edu.cn/" target="_blank" rel="noopener"><span>光电科学与工程学院</span>{% include icon-arrow.html dir="up-right" variant="badge" %}</a>
</div>

<section class="cv-section">
  <div class="cv-section__head">
    <h2>教育与经历</h2>
  </div>
  <ol class="cv-timeline">
    <li class="cv-timeline__item">
      <span class="cv-timeline__period">2009.02 — 至今</span>
      <div class="cv-timeline__body">
        <h3>浙江大学 · 光电科学与工程学院</h3>
        <p>2009年2月加入浙江大学，研究领域包括<strong>智能视觉辅助技术</strong>、精密光电检测技术、自动化光学设计、事件相机与计算成像等。</p>
      </div>
    </li>
    <li class="cv-timeline__item">
      <span class="cv-timeline__period">2005.10 — 2009.01</span>
      <div class="cv-timeline__body">
        <h3>英国 Huddersfield 大学 · 精密计量中心（博士后）</h3>
        <p>在英国皇家学会国际访问博士后奖学金和英国工程物理委员会（EPSRC）资助下开展博士后研究。</p>
      </div>
    </li>
    <li class="cv-timeline__item">
      <span class="cv-timeline__period">1997.09 — 2005.07</span>
      <div class="cv-timeline__body">
        <h3>清华大学 · 本科 / 博士</h3>
        <p>生于 1979年11月，1997年考入北京清华大学，2001年与2005年分别获得清华大学本科和博士学位。</p>
      </div>
    </li>
  </ol>
</section>

<section class="cv-section">
  <div class="cv-section__head">
    <h2>学术任职与人才计划</h2>
  </div>
  <div class="cv-appointments">
    <div class="cv-appointment-card">
      <span class="cv-appointment-card__tag">现任</span>
      <h3>浙江大学国家光学仪器工程技术研究中心副主任</h3>
      <p>负责精密光学测量、智能感知与计算成像相关科研与工程技术研发。</p>
    </div>
    <div class="cv-appointment-card">
      <span class="cv-appointment-card__tag">2019</span>
      <h3>唐立新教学名师奖</h3>
      <p>长期深耕一线本科生与研究生教学及科研指导。</p>
    </div>
    <div class="cv-appointment-card">
      <span class="cv-appointment-card__tag">2014</span>
      <h3>杭州市“521”计划专家</h3>
      <p>获评杭州市全球引才“521”计划高层次人才专家。</p>
    </div>
  </div>
</section>

<section class="cv-section">
  <div class="cv-section__head">
    <h2>科研与成果</h2>
  </div>
  <div class="cv-stats">
    <div class="cv-stat">
      <span class="cv-stat__num">{{ m.total_citations }}</span>
      <span class="cv-stat__label">学术总引用（OpenAlex）</span>
    </div>
    <div class="cv-stat">
      <span class="cv-stat__num">{{ m.h_index }}</span>
      <span class="cv-stat__label">h-index（i10-index {{ m.i10_index }}）</span>
    </div>
    <div class="cv-stat">
      <span class="cv-stat__num">{{ pub_total }}+</span>
      <span class="cv-stat__label">本站收录论文（累计 {{ m.works_indexed }} 篇）</span>
    </div>
    <div class="cv-stat">
      <span class="cv-stat__num">{{ m.patents_count }}</span>
      <span class="cv-stat__label">授权与合作专利（含国际专利）</span>
    </div>
  </div>

  {% include citations-chart.html %}

  <p class="cv-prose">课题组面向开放、复杂、动态场景的光学测量与智能感知等方向，围绕<strong>自动化光学设计</strong>、<strong>事件相机</strong>与<strong>计算成像</strong>开展系统研究。截至 {{ m.updated_at }}，本站已收录代表性论文 <strong>{{ pub_total }} 篇</strong>（OpenAlex 检索累计 {{ m.works_indexed }} 篇，总引用 <strong>{{ m.total_citations }} 次</strong>，h-index <strong>{{ m.h_index }}</strong>，近 5 年引用持续快速增长），成果广泛发表于 CVPR、ECCV、NeurIPS、ACM MM、IEEE TPAMI、TIP、TITS、TCI、Optics Express 等领域顶级会议与期刊；拥有或与他人合作专利 <strong>{{ m.patents_count }} 项</strong>（含国际专利），并多次获得期刊亮点推荐与大会最佳论文，相关“AI赋能的精密光学制造”成果入选<strong>浙江省工程科技创新十大案例</strong>。</p>
</section>

<section class="cv-section cv-section--last">
  <div class="cv-section__head">
    <h2>个人荣誉</h2>
  </div>
  <ul class="cv-honors">
    <li>唐立新教学名师奖</li>
    <li>“浙江省青年教师教学竞赛”一等奖</li>
    <li>浙江大学优质教学成果奖</li>
    <li>浙江大学三育人先进个人</li>
    <li>浙江大学师德先进个人</li>
    <li>浙江大学优秀研究生德育导师</li>
    <li>浙江大学优秀德育导师</li>
    <li>光电学院先进工作者</li>
    <li>光电系杰出贡献奖</li>
    <li>光电系我最喜爱的教师</li>
  </ul>
</section>
