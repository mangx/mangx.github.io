(() => {
  'use strict';
  const translations = {
      news_tohoku: [
        'Visited the Research Institute of Electrical Communication (RIEC), Tohoku University, for an invited talk and research discussions.',
        '赴东北大学电气通信研究所（RIEC）进行学术访问，并开展受邀报告与研究交流。',
        '東北大学電気通信研究所（RIEC）を訪問し、招待講演および研究交流を行いました。'
      ],
    
      news_iwait: [
      'Our paper was accepted at IWAIT 2027 and selected as a Student Award Candidate.',
      '我们的论文被 IWAIT 2027 接收，并入选学生奖候选。',
      '論文がIWAIT 2027に採択され、学生賞候補に選出されました。'
    ],

    news_tuition: [
      'Awarded a Full Tuition Exemption for Outstanding Students by the University of Toyama.',
      '获得富山大学卓越学生全额学费减免。',
      '富山大学の令和8年度「卓越した学生に対する授業料免除」に採択されました。'
    ],

    news_travel: [
      'Awarded an International Conference Travel Grant by the University of Toyama.',
      '获得富山大学国际学会参加费用资助。',
      '富山大学の令和8年度「国際学会参加費助成金」に採択されました。'
    ],

    news_promodd: [
      'Our preprint, ProMoDD, is now available on arXiv.',
      '我们的预印本 ProMoDD 已在 arXiv 发布。',
      'プレプリント「ProMoDD」をarXivで公開しました。'
    ],

    news_scat: [
      'Awarded the SCAT Research Encouragement Grant.',
      '获得 SCAT 研究奖励金。',
      'SCAT研究奨励金に採択されました。'
    ],

    news_phd: [
      'Started my Ph.D. studies at the University of Toyama.',
      '在富山大学正式开始博士阶段学习。',
      '富山大学の博士後期課程に進学しました。'
    ],
    
    research_framework:['RESEARCH FRAMEWORK','研究体系','研究体系'],
    research_map:['Research map','研究方向地图','研究マップ'],
    core_label:['CORE RESEARCH','核心研究','研究の中心'],
    core:['Human Motion Understanding','人体运动理解','人の動作理解'],
    representation:['Motion Representation','运动表征','動作表現'],
    emotion:['Emotion Understanding','情感理解','感情理解'],
    language:['Motion & Language','动作与语言','動作と言語'],
    map_hint:['Select a research topic to explore its focus.','点击研究方向，查看具体研究重点。','研究テーマを選択すると、研究内容が表示されます。'],
    representation_detail:['Exploring efficient skeleton-based representations and dataset distillation for human action recognition.','探索高效的骨架动作表征与数据集蒸馏方法，面向人体动作识别。','人の動作認識に向けて、骨格ベースの効率的な表現とデータセット蒸留を研究しています。'],
    emotion_detail:['Understanding emotion categories and intensity from body movement, including asymmetric multimodal supervision.','从身体动作理解情绪类别与强度，探索非对称多模态监督。','身体動作から感情の種類や強度を理解し、非対称なマルチモーダル教師あり学習を探究しています。'],
    language_detail:['Exploring motion–language alignment and how semantic roles and body parts are represented in motion.','探索动作与语言的对齐，以及运动表征如何编码语义角色和身体部位。','動作と言語の対応付け、および意味役割と身体部位が動作表現にどう符号化されるかを探究しています。']
  };
  const phrases = [
    ['Publications','论文发表','研究業績'], ['CV','个人简历','履歴書'], ['Welcome!','欢迎','ようこそ'], ['About me','关于我','自己紹介'],
    ['INTRODUCTION','个人介绍','自己紹介'],['RESEARCH FOCUS','研究方向','研究分野'],['Research interests','研究兴趣','研究関心'],
    ['RECENT UPDATES','近期动态','最新情報'],['News','动态','ニュース'],['Invited talks','邀请报告','招待講演'],['ACADEMIC EXCHANGE','学术交流','学術交流'],
    ['HUMAN-CENTERED AI / MOTION RESEARCH','人本人工智能 / 人体运动研究','人間中心AI / 動作研究'],
    ['HUMAN MOVEMENT / SKELETON REPRESENTATIONS','人体运动 / 骨架表征','人体動作 / 骨格表現'],
    ['Understanding human movement through skeleton representations, emotion recognition and multimodal learning.','通过骨架表征、情感识别和多模态学习理解人体运动。','骨格表現、感情認識、マルチモーダル学習を通じて、人の動作を理解する。'],
    ['Ph.D. student interested in human motion understanding and multimodal learning.','博士研究生，关注人体运动理解与多模态学习。','博士後期課程。人の動作理解とマルチモーダル学習に関心があります。'],
    ['Japan','日本','日本'],['University of Toyama','富山大学','富山大学'],['Email','电子邮箱','メール'],['Follow','关注','フォロー'],
    ['Dataset Distillation','数据集蒸馏','データセット蒸留'],['Emotion Recognition','情感识别','感情認識'],['Computer Vision','计算机视觉','コンピュータビジョン'],['AI-driven Agricultural Informatics','AI 驱动的农业信息学','AIを活用した農業情報学'],
    ['Journal Articles','期刊论文','学術論文'],['International Conferences','国际会议','国際会議'],['Domestic Conference Papers (Japan)','日本国内会议论文','国内学会発表'],['Preprints','预印本','プレプリント'],
    ['Education','教育经历','学歴'],['Research experience','研究经历','研究経験'],['Work experience','工作经历','職歴'],['Achievements','荣誉与成就','受賞・実績'],['Skills','技能','スキル'],['Funding','科研资助','研究資金'],
    ['Programming Languages','编程语言','プログラミング言語'],['Language','语言','言語'],['Chinese','中文','中国語'],['English','英语','英語'],['Japanese (N1)','日语（N1）','日本語（N1）'],
    ['Ph.D in Engineering, University of Toyama, 2025 - 2029(expected)','富山大学，工学博士，2025–2029（预计）','富山大学 博士（工学）、2025–2029（予定）'],
    ['M.S. in Management, Graduate School of Chinese Academy of Agricultural Sciences, 2022 - 2025','中国农业科学院研究生院，管理学硕士，2022–2025','中国農業科学院大学院 管理学修士、2022–2025'],
    ['B.S. in Management, Harbin University of Science and Technology, 2018 - 2022','哈尔滨理工大学，管理学学士，2018–2022','ハルビン理工大学 管理学学士、2018–2022'],
    ['Information Mining for Germplasm Resources Applications in Staple Crops','主要粮食作物种质资源应用的信息挖掘','主要食用作物の遺伝資源利用に関する情報マイニング'],
    ['Research Direction: Efficient information mining based on Large Language Models','研究方向：基于大语言模型的高效信息挖掘','研究テーマ：大規模言語モデルによる効率的な情報マイニング'],
    ['Application Demonstration for Convergent Science Scenarios','融合科学场景应用示范','融合科学シナリオの応用実証'],
    ['Research Direction: Categorized Study of Agricultural Science and Technology Policies in the Yellow River Basin','研究方向：黄河流域农业科技政策分类研究','研究テーマ：黄河流域の農業科学技術政策の分類研究'],
    ['2025.03 - 2025.06: Prompt Engineer (Internship)','2025.03–2025.06：提示词工程师（实习）','2025.03–2025.06：プロンプトエンジニア（インターン）'],
    ['2019.01 - 2019.04: Front-end Developer (Internship)','2019.01–2019.04：前端开发（实习）','2019.01–2019.04：フロントエンド開発（インターン）'],
    ['Selected as a Student Award Candidate, IWAIT 2027','IWAIT 2027 学生奖候选','IWAIT 2027 学生賞候補に選出'],
    ['Short Paper Award, NICOGRAPH International 2026','NICOGRAPH International 2026 短论文奖','NICOGRAPH International 2026 Short Paper Award'],
    ['Third Prize of the 11th “Sharing Cup” Science and Technology Resources Sharing Service Innovation Competition (Agricultural Science Specialized Competition), April 2024','第十一届“共享杯”科技资源共享服务创新大赛（农业科学专项赛）三等奖，2024年4月','第11回「共享杯」科学技術資源共有サービスイノベーション大会（農業科学部門）三等賞、2024年4月'],
    ['Winner Award of National Artificial Intelligence Application Scenario Innovation Challenge, December 2023','全国人工智能应用场景创新挑战赛优胜奖，2023年12月','全国AI応用シナリオイノベーションチャレンジ 優勝賞、2023年12月'],
    ['First prize of the 10th “Sharing Cup” Science and Technology Resources Sharing Service Innovation Competition, April 2023','第十届“共享杯”科技资源共享服务创新大赛一等奖，2023年4月','第10回「共享杯」科学技術資源共有サービスイノベーション大会 一等賞、2023年4月'],
    ['Grand Prize of the 10th “Sharing Cup” Science and Technology Resources Sharing Service Innovation Competition (Agricultural Science Specialized Competition), April 2023','第十届“共享杯”科技资源共享服务创新大赛（农业科学专项赛）特等奖，2023年4月','第10回「共享杯」科学技術資源共有サービスイノベーション大会（農業科学部門）特等賞、2023年4月'],
    ['Full Tuition Exemption for Outstanding Students, University of Toyama (Fall 2026)','富山大学优秀学生全额学费减免（2026年秋季）','富山大学 優秀学生授業料全額免除（2026年秋学期）'],
    ['SCAT研究奨励金(2026 - now)','SCAT 研究奖励金（2026年至今）','SCAT研究奨励金（2026年〜現在）'],
    ['国際学会参加費助成金 (University of Toyama, 2026)','国际学会参会费用资助（富山大学，2026）','国際学会参加費助成金（富山大学、2026年）'],
    ['JST SPRINGプログラム(Declined)','JST SPRING 项目（已辞退）','JST SPRINGプログラム（辞退）'],
    ['Student Award Candidate','学生奖候选','学生賞候補'],['[Student Award Candidate]','[学生奖候选]','[学生賞候補]'],['[Short Paper Award]','[短论文奖]','[Short Paper Award]'],
    ['Sitemap','网站地图','サイトマップ'],['STYLE PREVIEW ONLY','仅样式示例','表示例のみ'],['Invited talk title','邀请报告题目','招待講演の題目'],['Host institution · Date','主办机构 · 日期','主催機関・日付'],['Illustrative card; not an actual academic record.','此卡片仅为样式示例，并非真实学术记录。','表示例であり、実際の研究業績ではありません。']
  ];
  const about = [
    ['', '我目前是富山大学的博士研究生，导师为张潮教授。我的主要研究聚焦于三维骨架动作识别，尤其关注通过数据集蒸馏提升通用下游任务的训练效率。近期，我将研究拓展至细粒度情感识别，利用骨架动作序列和深度学习架构区分复杂的社会情绪。','現在、富山大学の博士後期課程に在籍し、張潮教授の指導を受けています。主な研究分野は3次元骨格ベースの動作認識で、特にデータセット蒸留による汎用的な下流タスクの学習効率向上に取り組んでいます。最近は、骨格動作系列と深層学習を用いて複雑な社会的感情を識別する、細粒度感情認識へと研究を広げています。'],
    ['', '博士阶段之前，我在中国农业科学院国家农业科学数据中心（NASDC）学习三年并取得硕士学位。硕士期间，我主要研究复杂农业大数据的处理、挖掘与应用，通过大语言模型、知识图谱等计算机技术提升农业数据利用效率。我的经历包括开发自动化信息抽取和决策支持系统，以连接海量原始数据与实际农业洞见。','博士課程進学前は、中国農業科学院の国家農業科学データセンター（NASDC）で3年間、修士課程に在籍しました。当時は複雑な農業ビッグデータの処理・マイニング・活用を中心に、大規模言語モデルや知識グラフなどの技術を農業分野に導入し、データ利用効率の向上に取り組みました。情報抽出や意思決定支援の自動化システムを開発し、大量の生データを実用的な農業知見につなげる研究を行いました。']
  ];
  const normalize = s => s.replace(/\s+/g,' ').trim();
  const phraseMap = new Map(phrases.map(x=>[normalize(x[0]),x]));
  const index = {en:0,zh:1,ja:2}; let lang='en', topic='representation';
  try {const value=localStorage.getItem('personal-language');if(value in index)lang=value;} catch(e){}
  const originalNodes = [];
  const areas = document.querySelectorAll('.masthead__menu, #main, .page__footer');
  const skip = new Set(['SCRIPT','STYLE']);
  areas.forEach(area=>{
    const walker=document.createTreeWalker(area,NodeFilter.SHOW_TEXT);
    let n;while(n=walker.nextNode()){
      if(skip.has(n.parentElement.tagName)||n.parentElement.closest('[data-i18n],.home-about p,.news-copy,.map-detail,.lang-switch'))continue;
      const row=phraseMap.get(normalize(n.nodeValue));if(row)originalNodes.push([n,n.nodeValue,row]);
    }
  });
  const paragraphs=[...document.querySelectorAll('.home-about p')].map((e,i)=>({element:e,html:e.innerHTML,row:about[i]}));
  const news = document.querySelector(
  '.home-news .news-copy:not([data-i18n])'
);

const newsOriginal = news?.innerHTML;
  function renderMap(){
    const title=document.getElementById('map-topic-title'),detail=document.getElementById('map-topic-detail');
    if(!title||!detail)return;
    title.textContent=translations[topic][index[lang]];
    detail.textContent=translations[topic+'_detail'][index[lang]];
    document.querySelectorAll('.map-node').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)));
  }
  function apply(){
    document.documentElement.lang=lang==='zh'?'zh-CN':lang;
    document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
    document.querySelectorAll('[data-i18n]').forEach(e=>{const row=translations[e.dataset.i18n];if(row)e.textContent=row[index[lang]];});
    originalNodes.forEach(([n,original,row])=>{n.nodeValue=lang==='en'?original:original.replace(original.trim(),row[index[lang]]);});
    paragraphs.forEach(({element,html,row})=>{if(!row)return;if(lang==='en')element.innerHTML=html;else element.textContent=row[index[lang]];});
    if(news){news.innerHTML=newsOriginal;if(lang!=='en'){const link=news.querySelector('a');if(link){link.textContent=lang==='zh'?'短论文奖':'Short Paper Award';news.replaceChildren(document.createTextNode(lang==='zh'?'我们的论文获得 NICOGRAPH International 2026 ': '私たちの論文が NICOGRAPH International 2026 の '),link,document.createTextNode(lang==='zh'?'。':' を受賞しました。'));}}}
    renderMap();
    window.dispatchEvent(new Event('resize'));
  }
  document.querySelectorAll('[data-lang]').forEach(btn=>btn.addEventListener('click',()=>{lang=btn.dataset.lang;try{localStorage.setItem('personal-language',lang);}catch(e){}apply();}));
  document.querySelectorAll('.map-node').forEach(btn=>btn.addEventListener('click',()=>{topic=btn.dataset.topic;renderMap();}));
  apply();
})();
