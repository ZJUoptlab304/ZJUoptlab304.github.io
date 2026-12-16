---
layout: default
permalink: /
title: "汪凯巍课题组简介"
lang: zh
lab_view: home
author_profile: false
slides:
  - image: /images/previews/team-life/20260626-合影.jpg.webp
    alt: "2026年6月浙江大学光电科学与工程学院毕业合影"
    position: "center 46%"
    meta: "2026年6月 · 浙江大学玉泉校区教三"
  - image: /images/previews/team-life/20260425-合影.jpg.webp
    alt: "2026年4月课题组莫干山春游合影"
    position: "center 50%"
    meta: "2026年4月 · 湖州莫干山"
  - image: /images/previews/team-life/2025-06-07.jpg.webp
    alt: "2025年6月课题组毕业合影"
    position: "center 38%"
    meta: "2025年6月 · 浙江大学玉泉校区教三"
featured:
  - key: pub2024_011
    venue: IEEE TIP
    title: "CoBEV: Elevating Roadside 3D Object Detection with Depth and Height Complementarity"
    image: /images/publications/featured/cobev-teaser.png
    full_image: /images/research/2024-09-27-TIP/图片1.png
  - key: pub2024_002
    venue: ECCV
    title: "Temporal-Mapping Photography for Event Cameras"
    image: /images/publications/featured/temporal-mapping-teaser.png
    full_image: /images/research/2024-07-04-ECCV/图片1.png
  - key: pub2025_004
    venue: IEEE TCI
    title: "Towards Single-Lens Controllable Depth-of-Field Imaging via Depth-Aware Point Spread Functions"
    image: /images/publications/featured/depth-of-field-teaser.png
    full_image: /images/research/2025-02-03-TCI/图片1.png
redirect_from:
  - /about/
  - /about.html
---
{% assign m = site.data.scholar_metrics %}
{% assign pub_total = 0 %}
{% for g in site.data.publications.groups %}{% assign pub_total = pub_total | plus: g.items.size %}{% endfor %}
{% assign member_total = 0 %}
{% assign current_total = 0 %}
{% for grp in site.data.team.groups %}
  {% if grp.members %}
    {% assign member_total = member_total | plus: grp.members.size %}
    {% unless grp.alumni %}
      {% assign current_total = current_total | plus: grp.members.size %}
    {% endunless %}
  {% endif %}
{% endfor %}

<div class="scroll-progress" data-scroll-progress aria-hidden="true"></div>

<section class="hero-stage" data-hero-carousel aria-roledescription="carousel" aria-label="课题组风采轮播">
  <h1 class="sr-only">汪凯巍课题组</h1>
  <div class="hero-stage__viewport">
    <div class="hero-track" data-hero-track>
      {% for slide in page.slides %}
      <figure class="hero-slide{% if forloop.first %} is-active{% endif %}" data-hero-slide="{{ forloop.index0 }}" aria-hidden="{% if forloop.first %}false{% else %}true{% endif %}">
        <img src="{{ slide.image | relative_url }}" alt="{{ slide.alt | escape }}" style="object-position: {{ slide.position }};" loading="eager" decoding="async">
        <div class="hero-slide__scrim" aria-hidden="true"></div>
        {% if slide.meta %}
        <figcaption class="hero-slide__meta">
          <div class="hero-slide__meta-inner">
            <span>{{ slide.meta }}</span>
          </div>
        </figcaption>
        {% endif %}
      </figure>
      {% endfor %}
    </div>
  </div>

  <button class="hero-nav hero-nav--prev" type="button" data-hero-prev aria-label="上一张照片">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/></svg>
  </button>
  <button class="hero-nav hero-nav--next" type="button" data-hero-next aria-label="下一张照片">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>
  </button>

  <div class="hero-bottom-center">
    <div class="hero-dots" role="tablist" aria-label="轮播指示器">
      {% for slide in page.slides %}
      <button class="hero-dot{% if forloop.first %} is-active{% endif %}" type="button" role="tab" aria-selected="{% if forloop.first %}true{% else %}false{% endif %}" aria-label="切换到第 {{ forloop.index }} 张照片" data-hero-dot="{{ forloop.index0 }}"></button>
      {% endfor %}
    </div>
    <a class="hero-scroll-cue" href="#lab-overview" aria-label="向下滚动查看更多课题组内容">
      <span class="hero-scroll-cue__text">向下滚动继续</span>
      <span class="hero-scroll-cue__icon" aria-hidden="true">
        <svg viewBox="0 0 16 16" fill="none">
          <path d="M3.5 6 8 10.5 12.5 6"/>
        </svg>
      </span>
    </a>
  </div>
</section>

<main id="lab-overview" class="home-main" role="main">
  <div class="home-ambient-optics" aria-hidden="true">
    <span class="optic-orb optic-orb--gold" data-parallax="-90"></span>
    <span class="optic-orb optic-orb--ring" data-parallax="75"></span>
    <span class="optic-orb optic-orb--cyan" data-parallax="-65"></span>
  </div>

  <section class="home-band" aria-labelledby="lab-about-title">
    <div class="home-band__head" data-reveal="focus">
      <h2 id="lab-about-title">课题组简介</h2>
      <a class="home-pill-link" href="{{ '/cv/' | relative_url }}"><span>导师简介</span>{% include icon-arrow.html dir="up-right" variant="badge" %}</a>
    </div>

    <div class="lab-overview-card" data-reveal="aperture">
      <div class="lab-overview-card__text" data-reveal="focus" data-delay="80" data-parallax="14">
        <h3>面向开放动态场景的智能光学与计算成像研究</h3>
        <p>课题组依托<strong>浙江大学光电科学与工程学院</strong>与<strong>国家光学仪器工程技术研究中心</strong>，长期深耕自动化光学设计、事件相机、计算成像与多模态智能视觉感知，致力于打通光学物理先验与人工智能算法的前沿边界。</p>
        <p>研究成果广泛发表于 CVPR、ECCV、NeurIPS、ACM MM、IEEE TPAMI、TIP、TITS、TCI 等国际顶级会议与期刊；牵头研发的“AI赋能的精密光学制造”入选<strong>浙江省工程科技创新十大案例</strong>，并在国内光电龙头企业实现规模化应用。</p>
        <div class="lab-overview-card__links">
          <a href="{{ '/team/' | relative_url }}"><span>团队成员</span>{% include icon-arrow.html dir="right" variant="inline" %}</a>
          <a href="{{ '/open-source/' | relative_url }}"><span>开源生态</span>{% include icon-arrow.html dir="right" variant="inline" %}</a>
          <a href="{{ '/team-life/' | relative_url }}"><span>课题组生活</span>{% include icon-arrow.html dir="right" variant="inline" %}</a>
        </div>
      </div>

      <div class="lab-overview-card__metrics" data-parallax="-20">
        <a class="lab-metric" href="{{ '/team/' | relative_url }}" data-reveal="rise" data-delay="60">
          <span class="lab-metric__num" data-countup="{{ member_total }}">{{ member_total }}</span>
          <span class="lab-metric__label">课题组成员与校友</span>
          <span class="lab-metric__sub">在读 {{ current_total }} 人 · 毕业生 {{ member_total | minus: current_total }} 人</span>
        </a>
        <a class="lab-metric" href="{{ '/publications/' | relative_url }}" data-reveal="rise" data-delay="150">
          <span class="lab-metric__num" data-countup="{{ pub_total }}" data-suffix="+">{{ pub_total }}+</span>
          <span class="lab-metric__label">本站收录论文</span>
          <span class="lab-metric__sub">OpenAlex 累计 {{ m.works_indexed }} 篇</span>
        </a>
        <a class="lab-metric" href="{{ '/cv/' | relative_url }}" data-reveal="rise" data-delay="240">
          <span class="lab-metric__num" data-countup="{{ m.total_citations }}" data-format="comma">{{ m.total_citations }}</span>
          <span class="lab-metric__label">学术总引用</span>
          <span class="lab-metric__sub">h-index {{ m.h_index }} · 近5年 {{ m.recent_5yr_citations }}</span>
        </a>
        <a class="lab-metric" href="{{ '/patent/' | relative_url }}" data-reveal="rise" data-delay="330">
          <span class="lab-metric__num" data-countup="50" data-suffix="+">{{ m.patents_count }}</span>
          <span class="lab-metric__label">授权与合作专利</span>
          <span class="lab-metric__sub">含国际专利与核心光学器件</span>
        </a>
      </div>
    </div>
  </section>

  <section class="home-band" aria-labelledby="lab-directions-title">
    <div class="home-band__head" data-reveal="focus">
      <h2 id="lab-directions-title">研究方向</h2>
      <a class="home-pill-link" href="{{ '/publications/' | relative_url }}"><span>全部论文</span>{% include icon-arrow.html dir="right" variant="badge" %}</a>
    </div>

    <div class="direction-grid" data-parallax="-14">
      <article class="direction-card" data-reveal="focus" data-delay="0">
        <span class="direction-card__index">方向 01</span>
        <h3>自动化光学设计</h3>
        <p>探索端到端光学系统智能优化、生成式镜头设计（FlowLens）与光学设计智能体（LensDesigner），用人工智能革新精密成像镜头研发范式。</p>
        <div class="direction-card__tags">
          <span>光学智能体</span>
          <span>端到端设计</span>
          <span>生成式镜头</span>
        </div>
      </article>

      <article class="direction-card" data-reveal="focus" data-delay="120">
        <span class="direction-card__index">方向 02</span>
        <h3>事件相机与高速视觉</h3>
        <p>发挥事件相机微秒级时间分辨率与超高动态范围优势，突破极暗光高动态成像（EvTemMap）、一步到位高速自动对焦与高速动态感知关键技术。</p>
        <div class="direction-card__tags">
          <span>时域成像</span>
          <span>高速对焦</span>
          <span>高动态视觉</span>
        </div>
      </article>

      <article class="direction-card" data-reveal="focus" data-delay="220">
        <span class="direction-card__index">方向 03</span>
        <h3>计算成像与多模态感知</h3>
        <p>面向极简光学系统的像差校正与可控景深成像，融合偏振、全景与 RGB-D 多模态信息，赋能自动驾驶路侧 3D 检测与智能视觉辅助。</p>
        <div class="direction-card__tags">
          <span>像差校正</span>
          <span>可控景深</span>
          <span>多模态感知</span>
        </div>
      </article>
    </div>
  </section>

  <section class="home-band publications-list" aria-labelledby="home-featured-title">
    <div class="home-band__head" data-reveal="focus">
      <h2 id="home-featured-title">精选论文</h2>
      <a class="home-pill-link" href="{{ '/publications/' | relative_url }}"><span>查看全部</span>{% include icon-arrow.html dir="right" variant="badge" %}</a>
    </div>

    <div class="home-featured__list home-featured__list--editorial">
      {% assign papers = "" | split: "," %}
      {% for group in site.data.publications.groups %}{% assign papers = papers | concat: group.items %}{% endfor %}
      {% for pick in page.featured %}
        {% assign paper = papers | where: "key", pick.key | first %}
        {% unless paper %}{% continue %}{% endunless %}
        {% assign doi = paper.links | where: "label", "DOI" | first %}
        {% assign target = doi | default: paper.links.first %}
        {% assign display_title = pick.title | default: paper.title %}
        {% assign cover = pick.image %}
        {% assign full_cover = pick.full_image | default: pick.image %}
        <article class="featured-paper featured-paper--wide" data-reveal="rise" data-delay="{{ forloop.index0 | times: 110 }}">
          <a class="featured-paper__thumb" href="{{ full_cover | relative_url }}" data-gallery data-parallax="-14" aria-label="放大查看 {{ display_title | escape }}">
            {% include preview.html src=cover alt=display_title %}
          </a>
          <div class="featured-paper__body" data-parallax="10">
            <div class="featured-paper__meta"><span class="featured-paper__venue">{{ pick.venue }}</span><span class="featured-paper__year">{{ paper.year }}</span></div>
            <h3><a href="{{ target.url | escape }}">{{ display_title | escape }}</a></h3>
            <p>{% for author in paper.authors %}{% unless forloop.first %}, {% endunless %}{% if author.owner %}<strong>{{ author.name | escape }}</strong>{% else %}{{ author.name | escape }}{% endif %}{% endfor %}</p>
            <div class="publication-actions featured-paper__actions">
              {% for link in paper.links %}
                {% if link.label == "DOI" or link.label == "GitHub" %}<a class="publication-link" href="{{ link.url | escape }}">{{ link.label }}</a>{% endif %}
              {% endfor %}
              <span class="featured-bibtex-copy">
                <button class="featured-bibtex-copy__button" type="button" data-featured-bibtex-copy aria-label="复制 BibTeX"><span aria-hidden="true">📖</span> BibTeX</button>
                <span class="featured-bibtex-copy__feedback" data-featured-copy-feedback role="status"></span>
              </span>
            </div>
            <pre class="manual-copy" data-featured-bibtex-source hidden>{{ paper.bibtex | escape }}</pre>
          </div>
        </article>
      {% endfor %}
    </div>
  </section>

  <section class="home-band" aria-labelledby="home-news-title">
    <div class="home-dual">
      <div class="home-dual__news" data-parallax="14">
        <div class="home-band__head" data-reveal="focus">
          <h2 id="home-news-title">近期动态</h2>
          <a class="home-pill-link" href="{{ '/year-archive/' | relative_url }}"><span>查看全部</span>{% include icon-arrow.html dir="right" variant="badge" %}</a>
        </div>
        <div class="home-news-list">
          {% for event in site.data.lab_life.events limit:2 %}
            <a class="news-row" href="{{ '/team-life/' | relative_url }}#event-{{ event.date.zh | slugify: 'ascii' }}" data-reveal="rise" data-delay="{{ forloop.index0 | times: 70 }}">
              <span class="news-row__date">{{ event.date.zh }}</span>
              <span class="news-row__title">{{ event.summary.zh | default: event.description.zh | truncate: 42 | escape }}</span>
              <span class="news-row__arrow">{% include icon-arrow.html dir="right" variant="inline" %}</span>
            </a>
          {% endfor %}
          {% for post in site.posts limit:3 %}
            <a class="news-row" href="{{ post.url | relative_url }}" data-reveal="rise" data-delay="{{ forloop.index0 | plus: 2 | times: 70 }}">
              <span class="news-row__date">{{ post.date | date: "%Y年%-m月%-d日" }}</span>
              <span class="news-row__title">{{ post.title | escape }}</span>
              <span class="news-row__arrow">{% include icon-arrow.html dir="right" variant="inline" %}</span>
            </a>
          {% endfor %}
        </div>
      </div>

      <aside class="home-dual__opensource" data-reveal="focus" data-delay="140" data-parallax="-32" aria-labelledby="home-os-title">
        <h2 id="home-os-title">开源与数据集</h2>
        <p class="home-dual__desc">课题组在 GitHub 与 HuggingFace 持续开源代表性算法与多模态光学/视觉数据集，推动计算成像与感知社区共同发展。</p>
        <div class="home-os-pills">
          <a href="https://github.com/MasterHow/FlowLens" target="_blank" rel="noopener">FlowLens</a>
          <a href="https://github.com/zju-jiangqi/CIADA" target="_blank" rel="noopener">CIADA</a>
          <a href="https://github.com/ZhonghuaYi/FocusFlow_official" target="_blank" rel="noopener">FocusFlow</a>
          <a href="https://huggingface.co/datasets/Zhonghua/PASS_dataset/tree/main" target="_blank" rel="noopener">PASS Dataset</a>
          <a href="https://huggingface.co/datasets/Zhonghua/ZJU_RGB_P/tree/main" target="_blank" rel="noopener">ZJU-RGB-P</a>
          <a href="https://huggingface.co/datasets/Zhonghua/pRGB-D_dataset/tree/main" target="_blank" rel="noopener">pRGB-D</a>
        </div>
        <a class="home-os-cta" href="{{ '/open-source/' | relative_url }}"><span>浏览全部 15 项开源资源</span>{% include icon-arrow.html dir="right" variant="inline" %}</a>
      </aside>
    </div>
  </section>

  <section class="home-band home-band--join" aria-labelledby="home-join-title">
    <div class="lab-join-banner" data-reveal="aperture" data-parallax="-18">
      <div class="lab-join-banner__text" data-reveal="focus" data-delay="90">
        <h2 id="home-join-title">欢迎加入汪凯巍课题组</h2>
        <p>常年欢迎对<strong>自动化光学设计、事件相机、计算成像与计算机视觉</strong>感兴趣的博士后、博士生、硕士生及本科科研实习同学联系交流。</p>
        <p class="lab-join-banner__loc">浙江大学玉泉校区教三 331 · wangkaiwei@zju.edu.cn</p>
      </div>
      <div class="lab-join-banner__actions" data-reveal="rise" data-delay="180">
        <a class="join-pill join-pill--dark" href="mailto:{{ site.author.email }}">发送邮件联系</a>
        <a class="join-pill join-pill--light" href="{{ '/cv/' | relative_url }}">查看导师简介</a>
        <a class="join-pill join-pill--light" href="{{ '/team-life/' | relative_url }}">课题组生活</a>
      </div>
    </div>
  </section>

</main>
