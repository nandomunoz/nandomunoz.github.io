// Trama · the privacy page , in Spanish, English and Arabic.
// Short and in the same plain language as the cookie policy. It says only what
// the site really does: no sign-up, forms, comments, newsletter or adverts;
// visits counted with Cloudflare Web Analytics (no cookies); the host sees the visit like any server; Google only after the
// «yes» to YouTube. Draft from the legal report (local only, .claude/plan/informe-legal-maqueta.md §6.2). Same
// blocks as shared/cookies-policy.js.
//
// Contact: hola@soynando.com. Host: GitHub Pages (plan D2, decided 2026-11-18). ⟦…⟧ would mark anything else only the
// owner knows: do not publish with it.
export const UPDATED = '2026-12-29';

export const PRIVACY = {
  es: {
    title: 'Privacidad',
    deck: 'Qué datos tuyos pasan por esta web, quién los ve y cómo pedir que se borren.',
    read: 'Se lee en 2 minutos',
    updated: 'Actualizada el',
    blocks: [
      { h: 'Quién soy' },
      { p: 'Soy Nando Muñoz, una persona que tiene esta web como blog y portafolio personal. Yo decido qué se hace con tus datos aquí. Escríbeme a <a href="mailto:hola@soynando.com" dir="ltr">hola@soynando.com</a> para cualquier cosa de privacidad.' },
      { h: 'Lo que NO pido' },
      { p: 'Esta web no tiene registro, ni formularios, ni comentarios, ni boletín, ni publicidad. No te pido ningún dato.' },
      { h: 'Lo que pasa cuando entras' },
      { p: 'Para que una página llegue a tu pantalla, tu navegador la pide al servicio donde está alojada la web, que es GitHub Pages (GitHub, una empresa de Microsoft con sede en EE. UU.). En esa petición van tu dirección IP (la de tu conexión), tu navegador y la página que pides. El servicio guarda un registro técnico para protegerse de ataques. Lo hace el servicio por sí mismo; yo no veo esos registros ni los uso. Como GitHub está en EE. UU., tu IP puede viajar allí; GitHub se acoge al Marco de Privacidad de Datos UE-EE. UU. Su base legal es el interés del servicio en su seguridad (RGPD, art. 6.1.f).' },
      { h: 'Contar las visitas' },
      { p: 'Uso Cloudflare Web Analytics, de la empresa estadounidense Cloudflare, para saber cuántas visitas tiene cada página, desde qué países y webs llegan, con qué tipo de navegador y aparato, y si la página carga rápido. Al abrir una página, tu navegador le envía esos datos y, como en cualquier conexión, tu dirección IP. No usa cookies ni guarda nada en tu aparato. Cloudflare dice que descarta tu IP sin guardarla y que no te identifica por ella ni por tu navegador. Como es una empresa de EE. UU., los datos pueden viajar allí; Cloudflare se acoge al Marco de Privacidad de Datos UE-EE. UU. Yo solo veo totales, de los últimos seis meses como mucho. La base legal es mi interés legítimo en saber qué se lee y si la web funciona bien (RGPD, art. 6.1.f). Puedes oponerte bloqueando <code>static.cloudflareinsights.com</code> en tu navegador: la web funciona igual. Más detalles, en la <a href="https://www.cloudflare.com/privacypolicy/">política de privacidad de Cloudflare</a>.' },
      { h: 'Mis proyectos en esta dirección' },
      { p: 'Esta política vale también para mis proyectos que están dentro de nandomunoz.com, como nandomunoz.com/mockdata/. Todos cuentan las visitas como te acabo de explicar y ninguno pone cookies propias. Algunos guardan en tu navegador cosas para que funcionen, como el idioma, el color, tus ajustes o tu trabajo. Eso se queda en tu aparato. Además, algunos usan servicios de otras empresas, que reciben tu dirección IP:' },
      { ul: [
        '<strong>IKAY</strong> pide tu ubicación aproximada a ipapi.co, enseña un mapa de Google y mide tu velocidad con una foto de Wikimedia. Solo si pulsas «Aceptar» (art. 6.1.a).',
        '<strong>React para torpes</strong> usa el editor de CodeSandbox, que puede guardar cookies. Solo si lo abres (art. 6.1.a).',
        'Unos pocos cargan piezas de programa o imágenes desde servicios como jsDelivr, para poder funcionar (art. 6.1.f).'
      ] },
      { h: 'Vídeos de YouTube' },
      { p: 'Solo si pulsas «Aceptar y ver aquí». Entonces tu navegador se conecta con Google (YouTube), que recibe tu IP y puede guardar cookies. En esa parte Google y yo decidimos juntos cómo se carga el vídeo: yo elijo ponerlo y Google decide qué hace con tus datos. La base legal es tu consentimiento (art. 6.1.a), y puedes retirarlo cuando quieras. Hay más datos en la <a href="{cookies}">política de cookies</a>.' },
      { h: 'Si sales en una foto o en un tuit' },
      { p: 'Algunos artículos enseñan fotos de agrupaciones del Carnaval o tuits de otras personas, con su nombre. Si sales y quieres que lo quite, escríbeme a <a href="mailto:hola@soynando.com" dir="ltr">hola@soynando.com</a>.' },
      { h: 'Si me escribes' },
      { p: 'Si me escribes por correo o por una red social, uso tu nombre, tu dirección y lo que me cuentes solo para contestarte, y lo borro cuando la conversación termina, salvo que una ley me obligue a guardarlo. La base legal es mi interés legítimo en contestar a quien me escribe (RGPD, art. 6.1.f).' },
      { h: 'Con quién se comparten' },
      { p: 'Con el servicio donde está la web, con Cloudflare para contar las visitas, con Google solo si aceptas los vídeos, y con los servicios de mis proyectos que te he contado arriba. Con una autoridad, si la ley lo exige.' },
      { h: 'Tus derechos' },
      { p: 'Puedes pedirme que te diga qué datos tengo de ti, que los corrija, que los borre, que deje de usarlos o que te los dé para llevarlos a otro sitio. Te contesto en menos de un mes. Si crees que no he respetado tus derechos, puedes reclamar ante la <a href="https://www.aepd.es/">Agencia Española de Protección de Datos</a>.' },
      { h: 'Cambios' },
      { p: 'Si cambio algo, lo verás en la fecha de arriba.' }
    ]
  },
  en: {
    title: 'Privacy',
    deck: 'What data of yours passes through this site, who sees it and how to ask for it to be deleted.',
    read: 'A 2-minute read',
    updated: 'Updated on',
    blocks: [
      { h: 'Who I am' },
      { p: 'I am Nando Muñoz, a person who runs this site as a personal blog and portfolio. I decide what is done with your data here. Write to <a href="mailto:hola@soynando.com" dir="ltr">hola@soynando.com</a> about anything privacy-related.' },
      { h: 'What I do NOT ask' },
      { p: 'This site has no sign-up, no forms, no comments, no newsletter and no advertising. I do not ask you for any data.' },
      { h: 'What happens when you visit' },
      { p: 'For a page to reach your screen, your browser asks it from the service that hosts the site, which is GitHub Pages (GitHub, a Microsoft company based in the US). That request carries your IP address (your connection’s), your browser and the page you ask for. The service keeps a technical record to protect itself from attacks. The service does this on its own; I do not see or use those records. Because GitHub is in the US, your IP may travel there; GitHub relies on the EU-US Data Privacy Framework. Its legal basis is the service’s interest in its own security (GDPR, art. 6.1.f).' },
      { h: 'Counting visits' },
      { p: 'I use Cloudflare Web Analytics, from the US company Cloudflare, to know how many visits each page gets, which countries and websites they come from, what kind of browser and device is used, and whether the page loads quickly. When you open a page, your browser sends it that data and, as with any connection, your IP address. It uses no cookies and keeps nothing on your device. Cloudflare says that it discards your IP without storing it and does not identify you by it or by your browser. Because it is a US company, the data may travel there; Cloudflare relies on the EU-US Data Privacy Framework. I only see totals, for the last six months at most. The legal basis is my legitimate interest in knowing what is read and whether the site works well (GDPR, art. 6.1.f). You can object by blocking <code>static.cloudflareinsights.com</code> in your browser: the site works just the same. There is more in <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare’s privacy policy</a>.' },
      { h: 'My projects at this address' },
      { p: 'This policy also covers my projects that live inside nandomunoz.com, such as nandomunoz.com/mockdata/. They all count visits as I have just explained and none of them sets cookies of its own. Some keep things in your browser so that they work, such as the language, the colour, your settings or your work. That stays on your device. Some also use services from other companies, which receive your IP address:' },
      { ul: [
        '<strong>IKAY</strong> asks ipapi.co for your approximate location, shows a Google map and measures your speed with a photo from Wikimedia. Only if you press “Accept” (art. 6.1.a).',
        '<strong>React para torpes</strong> uses the CodeSandbox editor, which may keep cookies. Only if you open it (art. 6.1.a).',
        'A few load pieces of code or images from services such as jsDelivr, so that they can work (art. 6.1.f).'
      ] },
      { h: 'YouTube videos' },
      { p: 'Only if you press “Accept and watch here”. Then your browser connects to Google (YouTube), which receives your IP and may keep cookies. For that part Google and I decide together how the video is loaded: I choose to put it there and Google decides what it does with your data. The legal basis is your consent (art. 6.1.a), and you can take it back whenever you like. There is more in the <a href="{cookies}">cookie policy</a>.' },
      { h: 'If you appear in a photo or a tweet' },
      { p: 'Some posts show photos of Carnival groups or other people’s tweets, with their names. If you appear and want me to remove it, write to <a href="mailto:hola@soynando.com" dir="ltr">hola@soynando.com</a>.' },
      { h: 'If you write to me' },
      { p: 'If you write to me by email or on a social network, I use your name, your address and what you tell me only to answer you, and I delete it when the conversation ends, unless a law makes me keep it. The legal basis is my legitimate interest in answering whoever writes to me (GDPR, art. 6.1.f).' },
      { h: 'Who it is shared with' },
      { p: 'The service where the site is hosted, Cloudflare to count visits, Google only if you accept videos, and the services used by my projects that I listed above. With an authority, if the law requires it.' },
      { h: 'Your rights' },
      { p: 'You can ask me what data I hold about you, to correct it, to delete it, to stop using it or to give it to you to take elsewhere. I answer in under a month. If you think I have not respected your rights, you can complain to the Spanish data protection authority, the <a href="https://www.aepd.es/en">AEPD</a>.' },
      { h: 'Changes' },
      { p: 'If I change something, you will see it in the date above.' }
    ]
  },
  ar: {
    title: 'الخصوصية',
    deck: 'ما البيانات الخاصة بك التي تمرّ عبر هذا الموقع، ومن يراها، وكيف تطلب حذفها.',
    read: 'قراءة في دقيقتين',
    updated: 'آخر تحديث في',
    blocks: [
      { h: 'من أنا' },
      { p: 'أنا Nando Muñoz، شخص يدير هذا الموقع كمدوّنة شخصية ومعرض لأعماله. أنا من يقرّر ما يُفعل ببياناتك هنا. راسلني على <a href="mailto:hola@soynando.com" dir="ltr">hola@soynando.com</a> في أي أمر يخصّ الخصوصية.' },
      { h: 'ما الذي لا أطلبه' },
      { p: 'ليس في هذا الموقع تسجيل، ولا نماذج، ولا تعليقات، ولا نشرة بريدية، ولا إعلانات. لا أطلب منك أي بيانات.' },
      { h: 'ماذا يحدث عند زيارتك' },
      { p: 'لكي تصل الصفحة إلى شاشتك، يطلبها متصفّحك من الخدمة التي يُستضاف عليها الموقع، وهي GitHub Pages (GitHub، شركة تابعة لمايكروسوفت ومقرها الولايات المتحدة). يحمل هذا الطلب عنوان IP الخاص بك (عنوان اتصالك بالإنترنت)، ونوع متصفّحك، والصفحة التي تطلبها. تحتفظ الخدمة بسجلّ تقني لتحمي نفسها من الهجمات. تفعل الخدمة ذلك من تلقاء نفسها؛ أنا لا أرى هذه السجلات ولا أستخدمها. ولأن GitHub في الولايات المتحدة، فقد ينتقل عنوان IP الخاص بك إلى هناك؛ وتعتمد GitHub على إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة. الأساس القانوني لذلك هو مصلحة الخدمة في أمنها، وفق اللائحة العامة لحماية البيانات (GDPR)، المادة 6.1.f.' },
      { h: 'عدّ الزيارات' },
      { p: 'أستخدم Cloudflare Web Analytics، من شركة Cloudflare الأمريكية، لأعرف عدد زيارات كل صفحة، ومن أي بلدان ومواقع تأتي، وما نوع المتصفّح والجهاز، وهل تُحمَّل الصفحة بسرعة. عند فتح صفحة، يرسل متصفّحك إليها هذه البيانات، ومعها عنوان IP الخاص بك كما في أي اتصال. لا تستخدم الكوكيز، ولا تحفظ شيئًا على جهازك. وتقول Cloudflare إنها تتخلّص من عنوان IP دون حفظه، ولا تحدّد هويتك منه ولا من متصفّحك. ولأنها شركة أمريكية، فقد تنتقل البيانات إلى الولايات المتحدة؛ وتعتمد Cloudflare على إطار خصوصية البيانات بين الاتحاد الأوروبي والولايات المتحدة. أنا لا أرى إلا أرقامًا إجمالية، لآخر ستة أشهر على الأكثر. الأساس القانوني هو مصلحتي المشروعة في معرفة ما يُقرأ وهل يعمل الموقع جيدًا، وفق اللائحة العامة لحماية البيانات (GDPR)، المادة 6.1.f. يمكنك الاعتراض بحظر <code dir="ltr">static.cloudflareinsights.com</code> في متصفّحك، ويبقى الموقع يعمل كما هو. تجد المزيد في <a href="https://www.cloudflare.com/privacypolicy/">سياسة الخصوصية الخاصة بـ Cloudflare</a>.' },
      { h: 'مشاريعي على هذا العنوان' },
      { p: 'تسري هذه السياسة أيضًا على مشاريعي الموجودة داخل nandomunoz.com، مثل nandomunoz.com/mockdata/. كلها تعدّ الزيارات بالطريقة الموضّحة أعلاه، ولا يضع أيّ منها كوكيز خاصة به. ويحفظ بعضها في متصفّحك أشياء يحتاج إليها ليعمل، مثل اللغة أو اللون أو إعداداتك أو عملك، ويبقى ذلك على جهازك. ويستخدم بعضها أيضًا خدمات من شركات أخرى تتلقّى عنوان IP الخاص بك:' },
      { ul: [
        '<strong>IKAY</strong> يطلب موقعك التقريبي من ipapi.co، ويعرض خريطة من Google، ويقيس سرعتك بصورة من Wikimedia. فقط عند الضغط على «قبول» (المادة 6.1.a).',
        '<strong>React para torpes</strong> يستخدم محرّر CodeSandbox، الذي قد يحفظ كوكيز. فقط عند فتحه (المادة 6.1.a).',
        'وتحمّل مشاريع قليلة أجزاء برمجية أو صورًا من خدمات مثل jsDelivr لكي تعمل (المادة 6.1.f).'
      ] },
      { h: 'فيديوهات YouTube' },
      { p: 'يحدث هذا فقط عند الضغط على «قبول والمشاهدة هنا». عندها يتصل متصفّحك بشركة Google (YouTube)، وهي تتلقّى عنوان IP الخاص بك وقد تحفظ ملفات تعريف الارتباط (الكوكيز). في هذا الجزء أقرّر أنا و Google معًا كيف يُحمَّل الفيديو: أنا أختار وضعه هنا، و Google تقرّر ماذا تفعل ببياناتك. الأساس القانوني هو موافقتك (المادة 6.1.a)، ويمكنك سحبها متى شئت. تجد المزيد في <a href="{cookies}">سياسة ملفات تعريف الارتباط</a>.' },
      { h: 'عند ظهورك في صورة أو تغريدة' },
      { p: 'تعرض بعض المقالات صورًا لفرق الكرنفال أو تغريدات لأشخاص آخرين، مع أسمائهم. إذا ظهرت فيها وتريد أن أحذفها، راسلني على <a href="mailto:hola@soynando.com" dir="ltr">hola@soynando.com</a>.' },
      { h: 'عند مراسلتي' },
      { p: 'إذا راسلتني بالبريد الإلكتروني أو عبر شبكة اجتماعية، أستخدم اسمك وعنوانك وما تخبرني به فقط للرد عليك، وأحذفه عند انتهاء المحادثة، إلا إذا ألزمني القانون بالاحتفاظ به. الأساس القانوني هو مصلحتي المشروعة في الرد على من يراسلني، وفق اللائحة العامة لحماية البيانات (GDPR)، المادة 6.1.f.' },
      { h: 'مع من تُشارَك البيانات' },
      { p: 'تُشارَك مع الخدمة التي يُستضاف عليها الموقع، ومع Cloudflare لعدّ الزيارات، ومع Google فقط إذا وافقت على عرض الفيديوهات، ومع خدمات مشاريعي المذكورة أعلاه. وتُشارَك مع جهة رسمية إذا أوجب القانون ذلك.' },
      { h: 'حقوقك' },
      { p: 'يمكنك أن تطلب مني أن أخبرك بالبيانات التي أحتفظ بها عنك، أو أن أصحّحها، أو أن أحذفها، أو أن أتوقف عن استخدامها، أو أن أعطيك نسخة منها لتنقلها إلى مكان آخر. أردّ عليك في أقل من شهر. إذا رأيت أنني لم أحترم حقوقك، يمكنك تقديم شكوى إلى <a href="https://www.aepd.es/en">الوكالة الإسبانية لحماية البيانات (AEPD)</a>.' },
      { h: 'التغييرات' },
      { p: 'إذا غيّرت شيئًا، فسترى ذلك في التاريخ أعلاه.' }
    ]
  }
};
