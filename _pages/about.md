---
permalink: /
title: "汪凯巍课题组简介"
lang: zh
lab_view: home
featured:
  - { key: pub2024_011, venue: IEEE TIP, image: cobev.jpg }
  - { key: pub2024_002, venue: ECCV, image: temporal-mapping.jpg }
  - { key: pub2025_004, venue: IEEE TCI, image: depth-of-field.jpg }
author_profile: true
redirect_from:
  - /about/
  - /about.html
---

<div class="home-intro">
  <p class="home-intro__eyebrow">浙江大学光电科学与工程学院</p>
  <h2>汪凯巍课题组</h2>
  <ul class="home-intro__highlights">
    <li>研究方向覆盖自动化光学设计、事件相机与计算成像。</li>
    <li>成果发表于 CVPR、ECCV、IEEE TPAMI、TIP、TIV 等重要会议与期刊。</li>
    <li>课题组生活丰富，定期开展春游、聚餐与团建活动。</li>
  </ul>
</div>

<section class="home-featured publications-list" aria-labelledby="home-featured-title">
  <div class="home-featured__heading">
    <div>
      <p class="home-featured__eyebrow">SELECTED PUBLICATIONS</p>
      <h2 id="home-featured-title">精选论文</h2>
    </div>
    <a href="{{ '/publications/' | relative_url }}">查看全部 <span aria-hidden="true">→</span></a>
  </div>

  <div class="home-featured__list">
    {% assign papers = "" | split: "," %}
    {% for group in site.data.publications.groups %}{% assign papers = papers | concat: group.items %}{% endfor %}
    {% for pick in page.featured %}
      {% assign paper = papers | where: "key", pick.key | first %}
      {% unless paper %}{% continue %}{% endunless %}
      {% assign doi = paper.links | where: "label", "DOI" | first %}
      {% assign target = doi | default: paper.links.first %}
      {% assign cover = pick.image | prepend: "/images/publications/featured/" %}
      <article class="featured-paper">
        <a class="featured-paper__thumb" href="{{ cover | relative_url }}" data-gallery aria-label="放大查看 {{ paper.title | escape }}">
          {% include preview.html src=cover alt=paper.title %}
        </a>
        <div class="featured-paper__body">
          <div class="featured-paper__meta"><span>{{ pick.venue }}</span><span>{{ paper.year }}</span></div>
          <h3><a href="{{ target.url | escape }}">{{ paper.title | escape }}</a></h3>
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

<section class="home-news" aria-labelledby="home-news-title">
  <div class="home-featured__heading">
    <h2 id="home-news-title">近期动态</h2>
    <a href="{{ '/year-archive/' | relative_url }}">科研动态 <span aria-hidden="true">→</span></a>
  </div>
  {% for event in site.data.lab_life.events limit:2 %}
    <a class="news-row" href="{{ '/team-life/' | relative_url }}#event-{{ event.date.zh | slugify: 'ascii' }}">
      <span>{{ event.date.zh }}</span><span>{{ event.summary.zh | default: event.description.zh | truncate: 38 | escape }}</span>
    </a>
  {% endfor %}
  {% for post in site.posts limit:1 %}
    <a class="news-row" href="{{ post.url | relative_url }}">
      <span>{{ post.date | date: "%Y年%-m月%-d日" }}</span><span>{{ post.title | escape }}</span>
    </a>
  {% endfor %}
</section>
