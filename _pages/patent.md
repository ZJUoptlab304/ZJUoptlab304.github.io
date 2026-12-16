---
layout: archive
title: "专利"
permalink: /patent/
author_profile: false
lang: zh
lab_view: patent
---

<div class="directory patent-directory" data-directory data-unit="项专利">
  <div class="directory-tools" hidden>
    <input type="search" aria-label="搜索专利" placeholder="搜索专利名称、发明人或专利号" autocomplete="off">
    <select aria-label="按年份筛选">
      <option value="">全部年份</option>
      {% for group in site.data.patents.groups %}<option value="{{ group.year }}">{{ group.year }} 年</option>{% endfor %}
    </select>
    <span class="directory-count" role="status"></span>
    <button type="button" data-reset hidden>重置</button>
    <div class="directory-tabs" role="group" aria-label="按专利类型筛选">
      <button type="button" data-choice="" aria-pressed="true">全部</button>
      <button type="button" data-choice="发明专利" aria-pressed="false">发明专利</button>
      <button type="button" data-choice="实用新型" aria-pressed="false">实用新型</button>
      <button type="button" data-choice="外观设计" aria-pressed="false">外观设计</button>
    </div>
  </div>

  {% for group in site.data.patents.groups %}
  <section class="patent-year" data-group="{{ group.year }}">
    <div class="patent-year__head">
      <h2>{{ group.year }} 年</h2>
      <span data-count>{{ group.items.size }}</span>
    </div>
    <ul class="patent-list">
      {% for item in group.items %}
      {% assign type_slug = "invention" %}
      {% if item.type == "实用新型" %}{% assign type_slug = "utility" %}{% elsif item.type == "外观设计" %}{% assign type_slug = "design" %}{% endif %}
      <li class="patent-card" data-entry data-type="{{ item.type }}">
        <div class="patent-card__main">
          <div class="patent-card__top">
            <span class="patent-badge patent-badge--{{ type_slug }}">{{ item.type }}</span>
            <span class="patent-number">CN {{ item.number }}</span>
          </div>
          <h3 class="patent-title">{{ item.title }}</h3>
          <p class="patent-inventors">发明人：{{ item.inventors }}</p>
        </div>
      </li>
      {% endfor %}
    </ul>
  </section>
  {% endfor %}
</div>
