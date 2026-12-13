---
permalink: /
title: "Welcome! "
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% include motion-banner.html %}

<div class="home-editorial">

<section class="home-about">
<header class="editorial-heading"><span>INTRODUCTION</span><h2>About me</h2></header>
<p>I am currently a Ph.D. student at the <strong>University of
Toyama</strong>, under the supervision of <strong>Prof. Chao
Zhang</strong>. My primary research focuses on <strong>3D skeleton-based
action recognition</strong>, with a specific emphasis on <strong>dataset
distillation</strong> to optimize training efficiency for general
downstream tasks. Recently, I have extended my research into
<strong>fine-grained emotion recognition</strong>, leveraging skeleton
sequences to distinguish complex social emotions through advanced deep
learning architectures.</p>
<p>Prior to my doctoral studies, I spent three years as a Master’s
student at the <strong>National Agricultural Science Data Center
(NASDC)</strong> of the Chinese Academy of Agricultural Sciences. During
this period, my work centered on the <strong>processing, mining, and
application of complex agricultural big data</strong>. I focused on
enhancing data utilization rates by integrating computer science
techniques—such as <strong>Large Language Models (LLMs)</strong> and
<strong>Knowledge Graphs</strong>—into the agricultural domain. My
experience involved developing automated systems for information
extraction and decision support, aiming to bridge the gap between
massive raw data and practical agricultural insights.</p>

</section>

<section class="home-interests">
<header class="editorial-heading"><span>RESEARCH FOCUS</span><h2>Research interests</h2></header>

<ul class="research-links research-editorial">
  <li>Dataset Distillation</li>
  <li>Emotion Recognition</li>
  <li>Computer Vision</li>
  <li>AI-driven Agricultural Informatics</li>
</ul>

</section>

{% include research-map.html %}


<section class="home-news">
<header class="editorial-heading">
  <span>RECENT UPDATES</span>
  <h2>News</h2>
</header>

<div class="award-card">
  <time datetime="2026-12">2026/12</time>
  <span class="news-copy" data-i18n="news_tohoku">Visited the Research Institute of Electrical Communication (RIEC), Tohoku University, for an invited talk and research discussions.</span>
</div>


<div class="award-card">
  <time datetime="2026-11">2026/11</time>
  <span class="news-copy" data-i18n="news_tuition">Awarded a Full Tuition Exemption for Outstanding Students by the University of Toyama.</span>
</div>

<div class="award-card">
  <time datetime="2026-10">2026/10</time>
  <span class="news-copy" data-i18n="news_travel">Awarded an International Conference Travel Grant by the University of Toyama.</span>
</div>

<div class="award-card">
  <time datetime="2026-10">2026/10</time>
  <span class="news-copy" data-i18n="news_promodd">Our preprint, ProMoDD, is now available on arXiv.</span>
</div>

<div class="award-card">
  <time datetime="2026-09">2026/09</time>
  <span class="news-copy" data-i18n="news_iwait">Our paper was accepted at IWAIT 2027 and selected as a Student Award Candidate.</span>
</div>

<div class="award-card">
  <time datetime="2026-06">2026/06</time>
  <span class="news-copy">Our paper received the <a href="https://www.art-science.org/nicograph/nicoint2026/#nicoint2026-awards:~:text=and%20Haoran%20Xie-,Short%20Paper%20Award,-Human%20Action%20Recognition" target="_blank">Short Paper Award</a> at NICOGRAPH International 2026.</span>
</div>

<div class="award-card">
  <time datetime="2026-04">2026/04</time>
  <span class="news-copy" data-i18n="news_scat">Awarded the SCAT Research Encouragement Grant.</span>
</div>

<div class="award-card">
  <time datetime="2026-04">2026/04</time>
  <span class="news-copy" data-i18n="news_phd">Started my Ph.D. studies at the University of Toyama.</span>
</div>

</section>


{% if site.data.invited_talks.size > 0 %}
<h2 id="invited-talks">Invited talks</h2>
{% for talk in site.data.invited_talks %}
{% include invited-talk-card.html date=talk.date title=talk.title venue=talk.venue url=talk.url %}
{% endfor %}
{% endif %}

</div>
