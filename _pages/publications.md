---
layout: archive
title: "论文"
permalink: /publications/
author_profile: false
lang: zh
lab_view: publications
---
<div class="directory publications-list" data-directory data-unit="篇论文">
  <div class="directory-meta">
    <span>更新于 2026 年 12 月 13 日</span>
    {% if site.author.googlescholar %}<a href="{{ site.author.googlescholar }}">Google Scholar ↗</a>{% endif %}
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
