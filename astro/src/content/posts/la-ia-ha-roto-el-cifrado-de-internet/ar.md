---
title: "هل كسر الذكاء الاصطناعي تشفير الإنترنت؟"
excerpt: "انتشر على الشبكات أن ذكاءً اصطناعيًا فتح القفل الذي يحمي الإنترنت، القفل الذي يحرس مصرفك ومشترياتك ورسائلك. هذا غير صحيح، لكن شيئًا ما حدث فعلًا، وهناك الآن موعد لتغييره."
date: "2026-12-06"
category: "codigo-y-gestion"
tags: ["inteligencia-artificial","privacidad"]
lang: "ar"
translated: true
original: "https://nandomunoz.com/blog/la-ia-ha-roto-el-cifrado-de-internet/"
cover: {"src":"./cover.jpg","tone":"./cover.tone.webp","w":1600,"h":667,"alt":"قفل مكتوب عليه «RSA» بالأحمر، محطّم: عروته ملقاة على جانب، وجسمه مفتوح بحواف مسنّنة، وشظايا معدنية متناثرة على أرضية إسمنتية تحت شعاع ضوء؛ وعلى الجدار في الخلفية أصفار وآحاد","credit":"Nando Muñoz, imagen generada con IA."}
---

في أواخر نوفمبر انتشر على الشبكات أن ذكاءً اصطناعيًا «كسر RSA». RSA واحد من الأنظمة التي تحمي ما تفعله على الإنترنت: موقع مصرفك، ومشترياتك، وكثيرًا من عمليات تسجيل الدخول. لو كان ذلك صحيحًا لكانت كارثة. **لكنه ليس صحيحًا.** غير أن شيئًا ما حدث فعلًا، ويستحق الأمر أن نفصل الضجيج عمّا تغيّر حقًا.

## شكٌّ وُلد من تغريدة

في 28 نوفمبر كتب المطوّر [Franz Bruckhoff](https://www.linkedin.com/in/fbruckhoff/) على X أنه خرج للتو من مكالمة، وأن الشائعات ما زالت تقول إن أحد مختبرات الذكاء الاصطناعي الكبرى كسر RSA بطول 2048 بت، وهي النسخة التي يستخدمها الإنترنت كله تقريبًا. وفي اليوم التالي ردّ عليه Elon Musk:

<figure class="tweet"><blockquote lang="en">I’ve heard this from a few people</blockquote><figcaption><span>Elon Musk (@elonmusk)</span> · <a href="https://x.com/elonmusk/status/2127095392907248028" rel="noopener">29 نوفمبر 2026</a></figcaption></figure>

«سمعت هذا من بضعة أشخاص.» لا مختبر مسمّى ولا دليل. ومع ذلك كان هذا كافيًا ليطوف الخبر العالم.

والغريب أن إثبات الأمر سهل جدًا. هناك [أرقام تحدٍّ علنية](https://en.wikipedia.org/wiki/RSA_numbers) بقيت دون حل منذ عقود: من كسر RSA-2048 ما عليه إلا أن ينشر حلّ أحدها. وقد ذكّر بذلك في الليلة نفسها Peter Shor، عالم الرياضيات في MIT الذي اكتشف عام 1994 كيف يمكن لحاسوب كمّي أن يكسر RSA:

<figure class="tweet"><blockquote lang="en">There are rumors that AI has found one. I can’t find any real evidence for this, though. If the AI companies wanted to demonstrate that they had a fast factoring algorithm without giving away any details about it, they could do it pretty easily.</blockquote><figcaption><span>Peter Shor (@PeterShor1)</span> · <a href="https://x.com/PeterShor1/status/2127191261425639762" rel="noopener">30 نوفمبر 2026</a></figcaption></figure>

<figure class="pull"><blockquote><p>هناك شائعات بأن الذكاء الاصطناعي وجد واحدة [خوارزمية سريعة للتحليل إلى عوامل]. لكنني لا أجد أي دليل حقيقي. لو أرادت شركات الذكاء الاصطناعي أن تثبت أنها تملكها دون كشف التفاصيل، لاستطاعت ذلك بسهولة تامة.</p></blockquote><figcaption>Peter Shor على X (ترجمة التغريدة السابقة)</figcaption></figure>

لم يفعل أحد ذلك. وقد لخّص Moxie Marlinspike، مبتكر [Signal](https://signal.org/)، الأمر بحذر:

<figure class="tweet"><blockquote lang="en">Even with everything that has happened in math recently, and even with all the rumors, I think I’d be surprised if LLMs broke RSA.</blockquote><figcaption><span>Moxie Marlinspike (@moxie)</span> · <a href="https://x.com/moxie/status/2127124315019903338" rel="noopener">29 نوفمبر 2026</a></figcaption></figure>

«حتى مع كل ما حدث في الرياضيات مؤخرًا، ومع كل الشائعات، أظن أنني سأُفاجأ لو أن نماذج اللغة كسرت RSA.»

## ما حدث فعلًا

في 30 نوفمبر نشرت Anthropic أربع دراسات نظرية، توصّلت إليها بمساعدة نماذجها. وهي لا تتناول RSA، بل «الشبكات» (lattices)، وهي الرياضيات التي يقوم عليها التشفير الجديد بالذات، الذي يجري تثبيته استعدادًا لوصول الحواسيب الكمّية. إنها نتيجة جدّية، لكنها على الورق: تحتاج إلى حاسوب كمّي غير موجود، ولا تعمل إلا على أحجام أكبر بكثير من التي تُستخدم. وأكّد ذلك خبراء لا يعملون لدى Anthropic: [مجموعة من 21 خبير تشفير](https://cirg.org/statements/1/)، و[Trail of Bits](https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/)، و[Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/)، و[المركز البريطاني للأمن السيبراني](https://www.itpro.com/cybersecurity/encryption/anthropic-research-does-not-threaten-post-quantum-cryptography-says-ncsc). **التشفير الجديد ما زال آمنًا.**

<figure class="pull"><blockquote><p>تحتاج إلى حاسوب كمّي غير موجود، ولا تعمل إلا على أحجام أكبر بكثير من التي تُستخدم.</p></blockquote></figure>

وجاء الخبر الأخطر في 2 ديسمبر. فقد قالت [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) ووكالتان أمريكيتان أخريان إن شركات ذكاء اصطناعي أبلغتها باكتشافات تمسّ جزءًا من التشفير المستخدم، لكنها ليست، بحسب الوكالات، «تهديدًا فوريًا وواسع النطاق». ومع ذلك طلبت من أنظمة الأمن القومي الانتقال إلى التشفير الجديد الآن، لأن «الخصوم يجمعون بالفعل معلومات مشفّرة ليفكّوا تشفيرها حين تتوفر القدرات»، كما نقلت [Xataka](https://www.xataka.com/seguridad/nsa-pide-migrar-inmediatamente-a-criptografia-poscuantica-apple-openai-anthropic-otras-tecnologicas-estan-acuerdo) (بالإسبانية). وأيّدت التحذير ثماني شركات تقنية كبرى، من Apple إلى Google مرورًا بـ Anthropic وOpenAI. أما أي خوارزمية بالتحديد تثير القلق فلم يُعلن، مع أن Financial Times ([ملخص في Decrypt](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption)) تقول إنها ليست RSA-2048.

ونعم، هناك أرقام قياسية، لكنها أصغر: ففي سبتمبر، وبمساعدة الذكاء الاصطناعي وبطاقات الرسوميات، جرى كسر مفتاح RSA بطول [896 بت](https://en.wikipedia.org/wiki/RSA_numbers). إنه إنجاز، لكن RSA-2048 ما زال بعيدًا جدًا جدًا.

## لماذا هذه العجلة

إذا لم يكن شيء قد كُسر، فلماذا كل هذا الاستعجال؟ بسبب تكتيك له اسم معروف: «خزّن الآن، فكّ التشفير لاحقًا». يستطيع أحدهم أن يخزّن اليوم بيانات مشفّرة وينتظر حتى يمتلك حاسوبًا كمّيًا ليفتحها. وبالنسبة لكل ما يجب أن يبقى سرًّا بعد عشر أو خمس عشرة سنة، فإن المشكلة بدأت فعلًا.

وفوق ذلك، تحتاج المسألة كل عام إلى آلة أقل. ففي 2019 قُدّر أن كسر RSA-2048 يحتاج إلى نحو 20 مليون كيوبت؛ وفي 2025 خفّض Craig Gidney (من Google) الرقم إلى [أقل من مليون](https://arxiv.org/abs/2505.15917). ما زالت هذه حسابات على الورق، لكن الذكاء الاصطناعي يسرّع البحث ويجعل الجدول الزمني يجري أسرع. أما مفاتيح RSA بطول 1024 بت التي ما زالت في الأنظمة القديمة فتُعدّ ضعيفة أمام من يملك موارد كبيرة.

وهناك أيضًا مجهول: ما الذي أقلق NSA بالضبط. يشتبه خبراء مثل [Bruce Schneier](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) في منحنى إهليلجي واسع الاستخدام (P-256)، لكنه اشتباه لا حقيقة. وحتى يُنشر الأمر لا يستطيع أحد من الخارج التحقق منه.

## جدول الولايات المتحدة الزمني

التاريخ الذي يتردد، 2035، هو الصحيح، لكنه ليس الوحيد. هذه المواعيد تُلزم الحكومة الفدرالية ومورّديها، لا أنت ولا معظم الشركات؛ ومع ذلك فإن ما يقرره NIST (هيئة المعايير في الولايات المتحدة) ينتهي بأن يحدد وتيرة الصناعة كلها تقريبًا. وجوجل، مثلًا، وضعت لنفسها هدف 2029.

الطريق طويل. ففي مايو 2022 حدّد البيت الأبيض عام 2035 هدفًا في [مذكرة الأمن القومي NSM-10](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/)، وفي سبتمبر قدّمت NSA معيار CNSA 2.0، أي الخوارزميات التي ستضطر أنظمتها إلى استخدامها. وفي أغسطس 2024 نشر NIST [أول ثلاثة معايير ما بعد كمّية](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards)، فصار هناك ما يحلّ محل RSA. وهذا العام جاءت المواعيد الإلزامية: في يونيو، [الأمر التنفيذي 14412](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) و[المذكرة M-26-15](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf) الصادرة عن مكتب الإدارة والميزانية، وتقسّم الانتقال إلى خمس مراحل؛ وفي أكتوبر حدّد NIST موعد تقاعد RSA في وثيقته [IR 8547](https://csrc.nist.gov/pubs/ir/8547/final). وهذا ما ينتظرنا:

<luz-timeline aria-label="ما ينتظر الولايات المتحدة في الانتقال إلى التشفير ما بعد الكمّي، من اليوم إلى 2035">
<ol class="luz-timeline"><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-12-02">الآن</time><p class="luz-timeline__title">تحذير 2 ديسمبر</p><p class="luz-timeline__text">طلبت NSA وCISA ومكتب مدير الأمن السيبراني الوطني من أنظمة الأمن القومي تسريع الانتقال «فورًا».</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2027-01-01">1 يناير 2027</time><p class="luz-timeline__title">المشتريات الجديدة</p><p class="luz-timeline__text">يجب أن تلتزم كل المعدات الجديدة التي تُشترى لأنظمة الأمن القومي بمعيار CNSA 2.0، أي الخوارزميات التي تشترطها NSA.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2030-12-31">31 ديسمبر 2030</time><p class="luz-timeline__title">مفاتيح الأنظمة الحساسة</p><p class="luz-timeline__text">على الأنظمة الفدرالية الأشد حساسية أن تستخدم التشفير ما بعد الكمّي لتبادل المفاتيح (الأمر 14412). وفي تلك السنة يتوقف NIST عن التوصية بـ RSA.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2031-12-31">31 ديسمبر 2031</time><p class="luz-timeline__title">التوقيعات</p><p class="luz-timeline__text">وعلى الأنظمة نفسها أن تنقل توقيعاتها الرقمية أيضًا إلى التشفير ما بعد الكمّي.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2033">2033</time><p class="luz-timeline__title">خوارزميات جديدة فقط في NSA</p><p class="luz-timeline__text">يجب أن تستخدم متصفحات الأمن القومي وخوادمه وخدماته السحابية وأنظمة تشغيله خوارزميات CNSA 2.0 وحدها.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2035">2035</time><p class="luz-timeline__title">نهاية الانتقال</p><p class="luz-timeline__text">المرحلة الأخيرة من M-26-15: بقية الأنظمة الفدرالية. وفي العام نفسه يحظر NIST استخدام RSA والمنحنيات الإهليلجية في معاييره.</p></li></ol>
</luz-timeline>

## ماذا يقول الاتحاد الأوروبي عن هذا؟

لم يصدر الاتحاد الأوروبي أي تحذير خاص به، لكن موقفه هو نفسه منذ سنوات: **تغيير التشفير وفق جدول زمني، دون ذعر**. وهناك ثلاثة أمور.

**جدول زمني كان موجودًا من قبل.** في أبريل 2024 أوصت المفوضية الأوروبية دول الاتحاد بـ[تنسيق الانتقال إلى التشفير ما بعد الكمّي](https://eur-lex.europa.eu/legal-content/AR/TXT/?uri=CELEX:32024H1101) (التوصية 2024/1101). وفي يونيو 2025 [اتفقت الدول الأعضاء على خارطة طريق](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography) بدعم من المفوضية: البدء بالتغيير قبل نهاية 2026، وحماية الحالات الأعلى خطرًا، ومنها البنى التحتية الحيوية، في موعد أقصاه نهاية 2030، وإنهاء الباقي نحو 2035. إنها توصية وليست قانونًا، وتحذير NSA لم يغيّرها. وهذا ما ينتظرهم:

<luz-timeline layout="vertical" aria-label="خارطة طريق الاتحاد الأوروبي نحو التشفير ما بعد الكمّي، من اليوم إلى 2035">
<ol class="luz-timeline"><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-11-25">الآن</time><p class="luz-timeline__title">قانون الكم على الطاولة</p><p class="luz-timeline__text">قدّمت المفوضية مشروع قانونها، وقد يجعل مواعيد خارطة الطريق إلزامية. ولا يزال على البرلمان والدول الأعضاء أن يناقشاه.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-12-31">نهاية 2026</time><p class="luz-timeline__title">الخطوات الأولى</p><p class="luz-timeline__text">يُفترض أن تكون كل الدول الأعضاء قد بدأت الانتقال: خطط وطنية، وجرد لأماكن استخدام التشفير، وتجارب أولى.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2030-12-31">نهاية 2030</time><p class="luz-timeline__title">الحالات الأعلى خطرًا</p><p class="luz-timeline__text">يجب أن تكون حالات الاستخدام عالية الخطورة، ومنها البنى التحتية الحيوية (الطاقة والصحة والمال والنقل)، قد انتقلت إلى التشفير الجديد «في موعد أقصاه» ذلك التاريخ.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2035-12-31">نهاية 2035</time><p class="luz-timeline__title">البقية</p><p class="luz-timeline__text">تُكمل الحالات متوسطة الخطورة، ومنخفضتها «قدر المستطاع»، عملية الانتقال.</p></li></ol>
</luz-timeline>

**ردّ فعل على التحذير الأمريكي.** بحسب وكالة AP، كما نقلتها [Proceso](https://www.proceso.com.mx/internacional/2026/12/3/gigantes-de-ia-apoyan-llamado-de-eu-a-mejorar-cifrado-ante-el-temor-de-futuros-ciberataques-384783.html) (بالإسبانية)، قالت المفوضية إنها تشارك NSA مخاوفها. وقال المتحدث باسمها Thomas Regnier: «نعمل على حماية بنيتنا التحتية وأنظمتنا الأكثر حساسية»، وأضاف أن مشروع القواعد الجديدة الذي تعدّه المفوضية سيستند إلى التشفير ما بعد الكمّي.

**قانون في الطريق.** هذا المشروع هو قانون الكم (*Quantum Act*) الذي قدّمته المفوضية في 25 نوفمبر، قبل أن تنفجر الشائعة. وبحسب [El Español](https://www.elespanol.com/invertia/disruptores/politica-digital/europa/20261125/quantum-act-contratacion-publica-reservada-empresas-europeas-miles-cubits-logicos/1003744469574_0.html) (بالإسبانية)، فإنه سيتيح للمفوضية تحديد مواعيد ملزمة، وسيفرض أن تطلب المشتريات العامة في القطاعات الحيوية حلولًا جاهزة للتشفير ما بعد الكمّي. ولا يزال مجرد مقترح: على البرلمان والدول أن يناقشاه بعد.

أما بين الدول، فقد [نشرت الوكالة الفرنسية ANSSI](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/)، وهي الوكالة الوطنية للأمن السيبراني، تقييمها لما فعله الذكاء الاصطناعي. وبحسب [Le Monde Informatique](https://www.lemondeinformatique.fr/cybersecurite-conformite/ia-et-cryptographie-l-anssi-maintient-le-cap-sur-2030) (بالفرنسية)، فهي لا ترى تهديدًا عمليًا فوريًا، وتُبقي على توصيتها بترحيل الأنظمة الحساسة قبل نهاية 2030. أما الوكالة الألمانية BSI، بعد أن قالت إنها تراجع الشائعة، فاعتبرتها غير مؤكدة ونصحت بالانتقال إلى التشفير الجديد في أقرب وقت.

## ما هو مجرد دخان

إن القول بأن «الذكاء الاصطناعي كسر كل تشفير الإنترنت» كلام خاطئ: فقد اختلطت شائعة ودراسات نظرية عن موضوع آخر ورقم قياسي بمفاتيح صغيرة. ولا يوجد أي هجوم جارٍ على حساباتك أو رسائلك أو عملاتك المشفّرة. ثم إن Bitcoin لا يستخدم RSA أصلًا. وقد أراد خبير التشفير Nadim Kobeissi، الذي قرأ الدراسات قبل نشرها، أن يوضح ذلك لتهدئة الذعر:

<figure class="tweet"><blockquote lang="en">In order to help defuse economic uncertainty, which I think is a responsible thing to do, I will further disclose that I do not believe that this result affects major cryptocurrencies like Bitcoin or Ethereum as they are deployed today.</blockquote><figcaption><span>Nadim Kobeissi (@kaepora)</span> · <a href="https://x.com/kaepora/status/2127377768606232665" rel="noopener">30 نوفمبر 2026</a></figcaption></figure>

«للمساعدة في تهدئة حالة عدم اليقين الاقتصادي، وهذا أراه تصرفًا مسؤولًا، أضيف أنني لا أعتقد أن هذه النتيجة تؤثر في العملات المشفّرة الكبرى مثل Bitcoin أو Ethereum بالشكل الذي تعمل به اليوم.»

واحذر مما يأتي بعد كل فزع: رسائل بريد ورسائل عن «تحديث عاجل ما بعد كمّي». لا مصرفك ولا أي تطبيق سيطلب منك تثبيت شيء أو تسليم كلمات مرورك بسبب هذا.

## ما يمكنك فعله

لا شيء خاصًا. أبقِ هاتفك وحاسوبك ومتصفحك محدّثة: تغييرات التشفير تصل مع التحديثات دون أن تضطر إلى فعل شيء. وهذه هي النصيحة نفسها التي تذكرها [Infobae](https://www.infobae.com/tecno/2026/12/03/que-es-la-criptografia-poscuantica-y-que-puede-hacer-un-usuario-para-proteger-sus-datos/) (بالإسبانية)، وتشرح أيضًا أي الخدمات تستخدمه الآن. وكن حذرًا من أي رسالة تستغل هذا الخبر لتستعجلك. وإن كنت في إسبانيا وشككت في إحداها فاتصل مجانًا بالرقم **017**، [خط المساعدة في الأمن السيبراني التابع لـ INCIBE](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad) (بالإسبانية).

## المصادر

بالإسبانية:

- El Español: [Quantum Act: contratación pública reservada a empresas europeas y miles de cúbits lógicos en 2035](https://www.elespanol.com/invertia/disruptores/politica-digital/europa/20261125/quantum-act-contratacion-publica-reservada-empresas-europeas-miles-cubits-logicos/1003744469574_0.html) (25 نوفمبر 2026).
- Proceso (AP): [Gigantes de IA apoyan llamado de EU a mejorar cifrado ante el temor de futuros ciberataques](https://www.proceso.com.mx/internacional/2026/12/3/gigantes-de-ia-apoyan-llamado-de-eu-a-mejorar-cifrado-ante-el-temor-de-futuros-ciberataques-384783.html) (3 ديسمبر 2026).
- Xataka: [La NSA pide migrar «inmediatamente» a una criptografía poscuántica](https://www.xataka.com/seguridad/nsa-pide-migrar-inmediatamente-a-criptografia-poscuantica-apple-openai-anthropic-otras-tecnologicas-estan-acuerdo) (3 ديسمبر 2026).
- Infobae: [Qué es la criptografía poscuántica y qué puede hacer un usuario para proteger sus datos](https://www.infobae.com/tecno/2026/12/03/que-es-la-criptografia-poscuantica-y-que-puede-hacer-un-usuario-para-proteger-sus-datos/) (3 ديسمبر 2026).

بالإنجليزية (واثنان بالفرنسية):

- المفوضية الأوروبية: [التوصية (الاتحاد الأوروبي) 2024/1101](https://eur-lex.europa.eu/legal-content/AR/TXT/?uri=CELEX:32024H1101) بشأن خارطة طريق للانتقال المنسّق إلى التشفير ما بعد الكمّي (11 أبريل 2024).
- Cryptography Incident Review Group: [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/) (30 نوفمبر 2026).
- Trail of Bits: [Answering your questions about Anthropic's lattice cryptography results](https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/) (1 ديسمبر 2026).
- Cloudflare: [Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/) (1 ديسمبر 2026).
- NSA: [NSA Advises Immediate Transition to Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) (2 ديسمبر 2026).
- ITPro: [Anthropic research does not threaten post-quantum cryptography, says NCSC](https://www.itpro.com/cybersecurity/encryption/anthropic-research-does-not-threaten-post-quantum-cryptography-says-ncsc) (2 ديسمبر 2026).
- Decrypt، عن Financial Times: [OpenAI and Anthropic haven't broken RSA encryption](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption) (3 ديسمبر 2026).
- Bruce Schneier: [NSA Urging Rapid Transition to Post-Quantum Cryptography](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) (3 ديسمبر 2026).
- المفوضية الأوروبية: [EU reinforces its cybersecurity with post-quantum cryptography](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography) (23 يونيو 2025).
- ANSSI (بالفرنسية): [Avis de l'ANSSI sur les avancées permises par l'IA et leur impact sur la cryptographie](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/) (4 ديسمبر 2026).
- Le Monde Informatique (بالفرنسية): [IA et cryptographie : l'ANSSI appelle à accélérer la transition post-quantique](https://www.lemondeinformatique.fr/cybersecurite-conformite/ia-et-cryptographie-l-anssi-maintient-le-cap-sur-2030) (4 ديسمبر 2026).
- البيت الأبيض: [الأمر التنفيذي 14412، Securing the Nation Against Advanced Cryptographic Attacks](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) (22 يونيو 2026).
- OMB: [M-26-15, Execution of the Migration to Post-Quantum Cryptography](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf) (24 يونيو 2026).
- NIST: [IR 8547, Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final) (27 أكتوبر 2026).
- البيت الأبيض: [National Security Memorandum 10](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/) (4 مايو 2022).
- Craig Gidney: [How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917) (2025).
- ويكيبيديا: [RSA numbers](https://en.wikipedia.org/wiki/RSA_numbers)، أرقام التحدي ومن كسرها.

## للمزيد

- [INCIBE، تنبيهات للمواطنين](https://www.incibe.es/ciudadania/avisos): عمليات الاحتيال المنتشرة الآن (بالإسبانية).
- [INCIBE، الخط 017](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad): مساعدة مجانية وسرّية إن وصلك شيء مريب (بالإسبانية).
- [NIST، التشفير ما بعد الكمّي](https://csrc.nist.gov/projects/post-quantum-cryptography): المعايير الجديدة ولماذا تتغير (بالإنجليزية).
- [NCSC، جدول الانتقال ما بعد الكمّي](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines): المواعيد التي توصي بها المملكة المتحدة (بالإنجليزية).

*روجع في 6 ديسمبر 2026. إنها قصة لا تزال تتطور: قد تتغير التفاصيل.*

## تحديث (23 ديسمبر 2026)

أضيف فيديوهين بالإسبانية حول الموضوع: أحدهما من midudev والآخر من Pelado Nerd.

<figure class="video"><yt-facade video="GXpm9qKXmRs" title="Una IA encontró un error en la criptografía del futuro"><a href="https://www.youtube.com/watch?v=GXpm9qKXmRs" rel="noopener"><span class="video__title">Una IA encontró un error en la criptografía del futuro</span><span class="video__go">شاهد على YouTube ↗</span></a></yt-facade></figure>

<figure class="video"><yt-facade video="Py19izduL9c" title="Todo lo que tenés que saber sobre el crackeo a RSA está en este video"><a href="https://www.youtube.com/watch?v=Py19izduL9c" rel="noopener"><span class="video__title">Todo lo que tenés que saber sobre el crackeo a RSA está en este video</span><span class="video__go">شاهد على YouTube ↗</span></a></yt-facade></figure>
