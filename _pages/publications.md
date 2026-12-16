---
layout: archive
title: "论文"
permalink: /publications/
author_profile: false
lang: zh
lab_view: publications
---
<div class="directory publications-list" data-directory data-unit="篇论文">
  {% assign m = site.data.scholar_metrics %}
  <div class="directory-meta">
    <span>更新于 2026 年 12 月 13 日{% if m %} · 总引用 {{ m.total_citations }} · h-index {{ m.h_index }}{% endif %}</span>
    {% if site.author.googlescholar %}<a class="directory-action-link" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener"><span>Google Scholar</span>{% include icon-arrow.html dir="up-right" variant="badge" %}</a>{% endif %}
  </div>
  <div class="directory-tools" hidden>
    <input type="search" aria-label="搜索论文" placeholder="搜索论文标题、作者、期刊或会议" autocomplete="off">
    <select aria-label="按发表年份筛选">
      <option value="">全部年份</option>
      {% for group in site.data.publications.groups %}<option value="{{ group.year }}">{{ group.year }} 年</option>{% endfor %}
    </select>
    <span class="directory-count" role="status"></span>
    <button type="button" data-reset hidden>重置</button>
  </div>
  {% include publications-list.html %}
</div>
