---
title: "¿La IA ha roto el cifrado de internet?"
excerpt: "Corrió por las redes que una IA había forzado la cerradura que protege internet, la que guarda tu banco, tus compras y tus mensajes. No es verdad, pero algo sí ha pasado, y ya hay fecha para cambiarla."
date: "2026-12-06"
category: "codigo-y-gestion"
tags: ["inteligencia-artificial","privacidad"]
lang: "es"
translated: false
original: "https://nandomunoz.com/blog/la-ia-ha-roto-el-cifrado-de-internet/"
cover: {"src":"./cover.jpg","tone":"./cover.tone.webp","w":1600,"h":667,"alt":"Un candado con «RSA» grabado en rojo, destrozado: el arco suelto a un lado, el cuerpo reventado con los bordes dentados y fragmentos de metal esparcidos por un suelo de cemento, bajo un haz de luz; en la pared del fondo se ven ceros y unos","credit":"Nando Muñoz, imagen generada con IA."}
---

A finales de noviembre corrió por las redes que una inteligencia artificial había «roto RSA». RSA es uno de los sistemas que protegen lo que haces en internet: la web de tu banco, tus compras, muchos inicios de sesión. Si fuera verdad, sería un desastre. **No lo es.** Pero algo sí ha pasado, y merece la pena separar el ruido de lo que de verdad ha cambiado.

## Una duda que nace de un tuit

El 28 de noviembre, el desarrollador [Franz Bruckhoff](https://www.linkedin.com/in/fbruckhoff/) escribió en X que acababa de salir de una llamada y que seguían los rumores de que uno de los grandes laboratorios de IA había roto RSA de 2048 bits, la versión que usa casi todo internet. Al día siguiente le contestó Elon Musk:

<figure class="tweet"><blockquote lang="en">I’ve heard this from a few people</blockquote><figcaption><span>Elon Musk (@elonmusk)</span> · <a href="https://x.com/elonmusk/status/2127095392907248028" rel="noopener">29 de noviembre de 2026</a></figcaption></figure>

«Me lo han contado unas cuantas personas.» Ni un laboratorio con nombre, ni una prueba. Bastó para que el rumor diera la vuelta al mundo.

Lo curioso es que demostrarlo sería facilísimo. Hay [números de reto públicos](https://es.wikipedia.org/wiki/N%C3%BAmeros_RSA) que llevan décadas sin resolverse: quien hubiera roto RSA-2048 solo tendría que publicar la solución de uno. Lo recordó esa misma noche Peter Shor, el matemático del MIT que en 1994 descubrió cómo un ordenador cuántico podría romper RSA:

<figure class="tweet"><blockquote lang="en">There are rumors that AI has found one. I can’t find any real evidence for this, though. If the AI companies wanted to demonstrate that they had a fast factoring algorithm without giving away any details about it, they could do it pretty easily.</blockquote><figcaption><span>Peter Shor (@PeterShor1)</span> · <a href="https://x.com/PeterShor1/status/2127191261425639762" rel="noopener">30 de noviembre de 2026</a></figcaption></figure>

<figure class="pull"><blockquote><p>Hay rumores de que la IA ha encontrado uno [un algoritmo rápido para factorizar]. Pero no encuentro ninguna prueba real. Si las empresas de IA quisieran demostrar que lo tienen sin dar detalles, podrían hacerlo con bastante facilidad.</p></blockquote><figcaption>Peter Shor, en X (traducción del tuit anterior)</figcaption></figure>

Nadie lo ha hecho. Moxie Marlinspike, el creador de [Signal](https://signal.org/es/), lo resumió con prudencia:

<figure class="tweet"><blockquote lang="en">Even with everything that has happened in math recently, and even with all the rumors, I think I’d be surprised if LLMs broke RSA.</blockquote><figcaption><span>Moxie Marlinspike (@moxie)</span> · <a href="https://x.com/moxie/status/2127124315019903338" rel="noopener">29 de noviembre de 2026</a></figcaption></figure>

«Incluso con todo lo que ha pasado en matemáticas últimamente, y con todos los rumores, creo que me sorprendería que los modelos de lenguaje rompieran RSA.»

## Lo que sí ha pasado

El 30 de noviembre Anthropic publicó cuatro estudios teóricos, encontrados con ayuda de sus modelos. No tratan de RSA, sino de las «retículas», las matemáticas en las que se basa precisamente el cifrado nuevo, el que se está instalando para cuando lleguen los ordenadores cuánticos. Es un resultado serio, pero de papel: necesitaría un ordenador cuántico que no existe y solo funciona con tamaños mucho mayores que los que se usan. Lo confirmaron expertos que no trabajan para Anthropic: un [grupo de 21 criptógrafos](https://cirg.org/statements/1/), [Trail of Bits](https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/), [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) y el [centro de ciberseguridad británico](https://www.itpro.com/cybersecurity/encryption/anthropic-research-does-not-threaten-post-quantum-cryptography-says-ncsc). **El cifrado nuevo sigue siendo seguro.**

<figure class="pull"><blockquote><p>Necesitaría un ordenador cuántico que no existe y solo funciona con tamaños mucho mayores que los que se usan.</p></blockquote></figure>

Lo más serio llegó el 2 de diciembre. La [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) y otras dos agencias de Estados Unidos contaron que empresas de IA les habían comunicado descubrimientos que afectan a parte de la criptografía en uso, aunque no son, según ellas, «una amenaza inmediata y generalizada». Aun así, pidieron a los sistemas de seguridad nacional que se pasen al cifrado nuevo ya, porque, como recogió [Xataka](https://www.xataka.com/seguridad/nsa-pide-migrar-inmediatamente-a-criptografia-poscuantica-apple-openai-anthropic-otras-tecnologicas-estan-acuerdo), «los adversarios ya están recopilando información cifrada para descifrarla cuando las capacidades estén disponibles». Ocho grandes tecnológicas, de Apple a Google pasando por Anthropic y OpenAI, respaldaron el aviso. Qué algoritmo concreto preocupa no se ha dicho, aunque según el Financial Times ([resumen en Decrypt](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption)) no es RSA-2048.

Y sí, hay récords, pero más pequeños: en septiembre, con ayuda de IA y tarjetas gráficas, se rompió una clave RSA de [896 bits](https://en.wikipedia.org/wiki/RSA_numbers). Es un hito, pero RSA-2048 sigue estando muy, muy lejos.

## Por qué hay prisa

Si nada está roto, ¿a qué viene tanta urgencia? A una táctica con nombre propio: «guarda ahora, descifra después». Alguien puede almacenar hoy datos cifrados y esperar a tener un ordenador cuántico para abrirlos. Para lo que deba seguir siendo secreto dentro de diez o quince años, el problema ya ha empezado.

Además, cada año hace falta menos máquina. En 2019 se calculaba que romper RSA-2048 necesitaría unos 20 millones de cúbits; en 2025, Craig Gidney (Google) bajó la cifra a [menos de un millón](https://arxiv.org/abs/2505.15917). Siguen siendo cálculos en papel, pero la IA acelera la investigación y hace que el calendario corra más. Y las claves RSA de 1024 bits que aún quedan en sistemas antiguos ya se consideran débiles frente a quien tenga muchos recursos.

Hay también una incógnita: qué ha preocupado exactamente a la NSA. Expertos como [Bruce Schneier](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) sospechan de una curva elíptica muy usada (P-256), pero es una sospecha, no un hecho. Hasta que se publique, nadie de fuera puede comprobarlo.

## El calendario de Estados Unidos

La fecha que suena, 2035, es la buena, pero no es la única. Estas fechas obligan al Gobierno federal y a sus proveedores, no a ti ni a la mayoría de empresas; aun así, lo que decide el NIST (el organismo de normas de EE. UU.) acaba marcando el paso de casi toda la industria. Google, por ejemplo, se ha puesto como meta 2029.

El camino viene de lejos. En mayo de 2022 la Casa Blanca fijó 2035 como objetivo con el [memorando de seguridad nacional NSM-10](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/), y en septiembre la NSA presentó CNSA 2.0, los algoritmos que tendrán que usar sus sistemas. En agosto de 2024 el NIST publicó [los tres primeros estándares post-cuánticos](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), así que ya hay con qué sustituir a RSA. Este año llegaron las fechas obligatorias: en junio, la [orden ejecutiva 14412](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) y el [memorando M-26-15](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf) de la Oficina de Presupuesto, que reparte la migración en cinco fases; en octubre, el NIST puso fecha de jubilación a RSA en su [IR 8547](https://csrc.nist.gov/pubs/ir/8547/final). Esto es lo que queda por delante:

<luz-timeline aria-label="Lo que queda por delante en Estados Unidos para pasar al cifrado post-cuántico, de hoy a 2035">
<ol class="luz-timeline"><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-12-02">Ahora</time><p class="luz-timeline__title">El aviso del 2 de diciembre</p><p class="luz-timeline__text">La NSA, la CISA y la Oficina del Director Nacional de Ciberseguridad piden a los sistemas de seguridad nacional acelerar la transición «inmediatamente».</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2027-01-01">1 de enero de 2027</time><p class="luz-timeline__title">Compras nuevas</p><p class="luz-timeline__text">Todo equipo nuevo que se compre para los sistemas de seguridad nacional debe cumplir CNSA 2.0, los algoritmos que exige la NSA.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2030-12-31">31 de diciembre de 2030</time><p class="luz-timeline__title">Las llaves de los sistemas críticos</p><p class="luz-timeline__text">Los sistemas federales más sensibles deben usar cifrado post-cuántico para intercambiar claves (orden 14412). Ese año el NIST deja de recomendar RSA.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2031-12-31">31 de diciembre de 2031</time><p class="luz-timeline__title">Las firmas</p><p class="luz-timeline__text">Esos mismos sistemas deben pasar también sus firmas digitales al cifrado post-cuántico.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2033">2033</time><p class="luz-timeline__title">Solo algoritmos nuevos en la NSA</p><p class="luz-timeline__text">Navegadores, servidores, servicios en la nube y sistemas operativos de seguridad nacional deben usar ya solo algoritmos CNSA 2.0.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2035">2035</time><p class="luz-timeline__title">Fin de la migración</p><p class="luz-timeline__text">Última fase del M-26-15: el resto de sistemas federales. Y el NIST prohíbe RSA y las curvas elípticas en sus normas.</p></li></ol>
</luz-timeline>

## ¿Qué dice Europa sobre esto?

La Unión Europea no ha publicado ninguna alerta propia, pero su postura es la misma que lleva años: **cambiar de cifrado con calendario, sin pánico**. Lo que hay son tres cosas.

**Un calendario que ya existía.** En abril de 2024 la Comisión Europea recomendó a los países de la Unión [coordinar el salto al cifrado post-cuántico](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024H1101) (Recomendación 2024/1101). En junio de 2025, los Estados miembros, con el apoyo de la Comisión, [acordaron una hoja de ruta](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography): empezar a cambiar antes de que acabe 2026, tener protegidos los casos de más riesgo, infraestructuras críticas incluidas, a más tardar a finales de 2030, y terminar el resto hacia 2035. Es una recomendación, no una ley, y el aviso de la NSA no la ha movido. Así queda lo que tienen por delante:

<luz-timeline layout="vertical" aria-label="Hoja de ruta de la Unión Europea hacia el cifrado post-cuántico, de hoy a 2035">
<ol class="luz-timeline"><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-11-25">Ahora</time><p class="luz-timeline__title">La Ley Cuántica sobre la mesa</p><p class="luz-timeline__text">La Comisión ha presentado su propuesta de ley, que podría convertir en obligatorios los plazos de la hoja de ruta. Todavía tienen que discutirla el Parlamento y los Estados.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-12-31">Finales de 2026</time><p class="luz-timeline__title">Primeros pasos</p><p class="luz-timeline__text">Todos los Estados miembros deberían haber empezado ya la transición: planes nacionales, inventario de dónde se usa cifrado y primeras pruebas.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2030-12-31">Finales de 2030</time><p class="luz-timeline__title">Los casos de más riesgo</p><p class="luz-timeline__text">Los casos de uso de alto riesgo, infraestructuras críticas incluidas (energía, salud, finanzas, transporte), deben haber pasado al cifrado nuevo «a más tardar» en esa fecha.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2035-12-31">Finales de 2035</time><p class="luz-timeline__title">El resto</p><p class="luz-timeline__text">Los casos de riesgo medio, y los de riesgo bajo «en la medida de lo posible», completan la migración.</p></li></ol>
</luz-timeline>

**Una reacción tras el aviso de EE. UU.** Según la agencia AP, que recoge [Proceso](https://www.proceso.com.mx/internacional/2026/12/3/gigantes-de-ia-apoyan-llamado-de-eu-a-mejorar-cifrado-ante-el-temor-de-futuros-ciberataques-384783.html), la Comisión dijo compartir las preocupaciones de la NSA. Su portavoz, Thomas Regnier, afirmó: «Estamos trabajando para proteger nuestra infraestructura y sistemas más críticos», y añadió que la propuesta de nuevas normas que prepara la Comisión se apoyará en el cifrado post-cuántico.

**Una ley en camino.** Esa propuesta es la Ley Cuántica (*Quantum Act*), que la Comisión presentó el 25 de noviembre, antes de que estallara el rumor. Según [El Español](https://www.elespanol.com/invertia/disruptores/politica-digital/europa/20261125/quantum-act-contratacion-publica-reservada-empresas-europeas-miles-cubits-logicos/1003744469574_0.html), permitiría a la Comisión fijar plazos obligatorios y exigiría que las compras públicas de sectores críticos pidan soluciones preparadas para el cifrado post-cuántico. Todavía es una propuesta: falta que la discutan el Parlamento y los Estados.

Entre los países, la francesa ANSSI, la agencia nacional de ciberseguridad, [publicó su valoración](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/) de lo que ha hecho la IA. Según [Le Monde Informatique](https://www.lemondeinformatique.fr/cybersecurite-conformite/ia-et-cryptographie-l-anssi-maintient-le-cap-sur-2030), no ve ninguna amenaza práctica inmediata y mantiene la recomendación de migrar los sistemas sensibles antes de que acabe 2030. La alemana BSI, tras decir que estaba revisando el rumor, lo dio por no confirmado y aconsejó pasarse al cifrado nuevo cuanto antes.

## Lo que es humo

Que «la IA ha roto todo el cifrado de internet» es falso: se mezclaron un rumor, unos estudios teóricos sobre otra cosa y un récord con claves pequeñas. Tampoco hay ningún ataque en marcha contra tus cuentas, tus mensajes o tus criptomonedas. Bitcoin, además, no usa RSA. El criptógrafo Nadim Kobeissi, que había leído los estudios antes de que se publicaran, quiso dejarlo claro para frenar el pánico:

<figure class="tweet"><blockquote lang="en">In order to help defuse economic uncertainty, which I think is a responsible thing to do, I will further disclose that I do not believe that this result affects major cryptocurrencies like Bitcoin or Ethereum as they are deployed today.</blockquote><figcaption><span>Nadim Kobeissi (@kaepora)</span> · <a href="https://x.com/kaepora/status/2127377768606232665" rel="noopener">30 de noviembre de 2026</a></figcaption></figure>

«Para ayudar a calmar la incertidumbre económica, que creo que es lo responsable, añado que no creo que este resultado afecte a las grandes criptomonedas, como Bitcoin o Ethereum, tal y como funcionan hoy.»

Y cuidado con lo que viene detrás de cada susto: correos y mensajes de «actualización urgente post-cuántica». Ni tu banco ni ninguna app te pedirá instalar nada ni darle tus claves por esto.

## Qué puedes hacer tú

Nada especial. Mantén actualizados el móvil, el ordenador y el navegador: los cambios de cifrado llegan con las actualizaciones, sin que tengas que tocar nada. Es el mismo consejo que recoge [Infobae](https://www.infobae.com/tecno/2026/12/03/que-es-la-criptografia-poscuantica-y-que-puede-hacer-un-usuario-para-proteger-sus-datos/), donde también cuentan qué servicios ya lo usan. Y desconfía de cualquier mensaje que use esta noticia para meterte prisa. Si dudas de uno, llama gratis al **017**, la [línea de ayuda en ciberseguridad de INCIBE](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad).

## Fuentes

En español:

- El Español: [Quantum Act: contratación pública reservada a empresas europeas y miles de cúbits lógicos en 2035](https://www.elespanol.com/invertia/disruptores/politica-digital/europa/20261125/quantum-act-contratacion-publica-reservada-empresas-europeas-miles-cubits-logicos/1003744469574_0.html) (25 nov. 2026).
- Proceso (AP): [Gigantes de IA apoyan llamado de EU a mejorar cifrado ante el temor de futuros ciberataques](https://www.proceso.com.mx/internacional/2026/12/3/gigantes-de-ia-apoyan-llamado-de-eu-a-mejorar-cifrado-ante-el-temor-de-futuros-ciberataques-384783.html) (3 dic. 2026).
- Comisión Europea: [Recomendación (UE) 2024/1101](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32024H1101), sobre una hoja de ruta para la transición coordinada a la criptografía postcuántica (11 abr. 2024).
- Xataka: [La NSA pide migrar «inmediatamente» a una criptografía poscuántica](https://www.xataka.com/seguridad/nsa-pide-migrar-inmediatamente-a-criptografia-poscuantica-apple-openai-anthropic-otras-tecnologicas-estan-acuerdo) (3 dic. 2026).
- Infobae: [Qué es la criptografía poscuántica y qué puede hacer un usuario para proteger sus datos](https://www.infobae.com/tecno/2026/12/03/que-es-la-criptografia-poscuantica-y-que-puede-hacer-un-usuario-para-proteger-sus-datos/) (3 dic. 2026).

En inglés (y una en francés):

- Cryptography Incident Review Group: [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/) (30 nov. 2026).
- Trail of Bits: [Answering your questions about Anthropic's lattice cryptography results](https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/) (1 dic. 2026).
- Cloudflare: [Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/) (1 dic. 2026).
- NSA: [NSA Advises Immediate Transition to Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) (2 dic. 2026).
- ITPro: [Anthropic research does not threaten post-quantum cryptography, says NCSC](https://www.itpro.com/cybersecurity/encryption/anthropic-research-does-not-threaten-post-quantum-cryptography-says-ncsc) (2 dic. 2026).
- Decrypt, sobre el Financial Times: [OpenAI and Anthropic haven't broken RSA encryption](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption) (3 dic. 2026).
- Bruce Schneier: [NSA Urging Rapid Transition to Post-Quantum Cryptography](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) (3 dic. 2026).
- Comisión Europea: [EU reinforces its cybersecurity with post-quantum cryptography](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography) (23 jun. 2025).
- ANSSI (en francés): [Avis de l'ANSSI sur les avancées permises par l'IA et leur impact sur la cryptographie](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/) (4 dic. 2026).
- Le Monde Informatique (en francés): [IA et cryptographie : l'ANSSI appelle à accélérer la transition post-quantique](https://www.lemondeinformatique.fr/cybersecurite-conformite/ia-et-cryptographie-l-anssi-maintient-le-cap-sur-2030) (4 dic. 2026).
- Casa Blanca: [orden ejecutiva 14412, Securing the Nation Against Advanced Cryptographic Attacks](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) (22 jun. 2026).
- OMB: [M-26-15, Execution of the Migration to Post-Quantum Cryptography](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf) (24 jun. 2026).
- NIST: [IR 8547, Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final) (27 oct. 2026).
- Casa Blanca: [National Security Memorandum 10](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/) (4 may. 2022).
- Craig Gidney: [How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917) (2025).
- Wikipedia: [RSA numbers](https://en.wikipedia.org/wiki/RSA_numbers), los números de reto y quién los ha roto.

## Para saber más

- [INCIBE, avisos para la ciudadanía](https://www.incibe.es/ciudadania/avisos): las estafas que circulan ahora.
- [INCIBE, línea 017](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad): ayuda gratuita y confidencial si te llega algo sospechoso.
- [NIST, criptografía post-cuántica](https://csrc.nist.gov/projects/post-quantum-cryptography): los nuevos estándares y por qué se cambian (en inglés).
- [NCSC, calendario de migración post-cuántica](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines): los plazos que recomienda el Reino Unido (en inglés).

*Revisado el 6 de diciembre de 2026. Es una historia en marcha: los detalles pueden cambiar.*

## Actualización (23 de diciembre de 2026)

Añado dos vídeos sobre este tema, uno de midudev y otro de Pelado Nerd.

<figure class="video"><yt-facade video="GXpm9qKXmRs" title="Una IA encontró un error en la criptografía del futuro"><a href="https://www.youtube.com/watch?v=GXpm9qKXmRs" rel="noopener"><span class="video__title">Una IA encontró un error en la criptografía del futuro</span><span class="video__go">Ver en YouTube ↗</span></a></yt-facade></figure>

<figure class="video"><yt-facade video="Py19izduL9c" title="Todo lo que tenés que saber sobre el crackeo a RSA está en este video"><a href="https://www.youtube.com/watch?v=Py19izduL9c" rel="noopener"><span class="video__title">Todo lo que tenés que saber sobre el crackeo a RSA está en este video</span><span class="video__go">Ver en YouTube ↗</span></a></yt-facade></figure>
