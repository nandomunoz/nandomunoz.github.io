---
title: "Has AI broken the internet’s encryption?"
excerpt: "The word went round social media that an AI had picked the lock that protects the internet, the one that guards your bank, your purchases and your messages. It isn’t true, but something has happened, and there is already a date for changing it."
date: "2026-12-06"
category: "codigo-y-gestion"
tags: ["inteligencia-artificial","privacidad"]
lang: "en"
translated: true
original: "https://nandomunoz.com/blog/la-ia-ha-roto-el-cifrado-de-internet/"
cover: {"src":"./cover.jpg","tone":"./cover.tone.webp","w":1600,"h":667,"alt":"A padlock with “RSA” engraved in red, wrecked: the shackle lying to one side, the body burst open with jagged edges, and fragments of metal scattered across a concrete floor under a beam of light; on the wall behind, zeros and ones","credit":"Nando Muñoz, imagen generada con IA."}
---

At the end of November the word went round social media that an artificial intelligence had «broken RSA». RSA is one of the systems that protect what you do on the internet: your bank’s website, your purchases, many logins. If it were true, it would be a disaster. **It isn’t.** But something has happened, and it is worth separating the noise from what has really changed.

## A doubt born from a tweet

On 28 November, the developer [Franz Bruckhoff](https://www.linkedin.com/in/fbruckhoff/) wrote on X that he had just come off a call and that the rumours were still going round that one of the big AI labs had broken 2048-bit RSA, the version almost the whole internet uses. The next day Elon Musk replied:

<figure class="tweet"><blockquote lang="en">I’ve heard this from a few people</blockquote><figcaption><span>Elon Musk (@elonmusk)</span> · <a href="https://x.com/elonmusk/status/2127095392907248028" rel="noopener">29 November 2026</a></figcaption></figure>

Not a lab with a name, not a shred of proof. It was enough for the rumour to go round the world.

The curious thing is that proving it would be very easy. There are [public challenge numbers](https://en.wikipedia.org/wiki/RSA_numbers) that have gone unsolved for decades: anyone who had broken RSA-2048 would only have to publish the solution to one of them. Peter Shor, the MIT mathematician who in 1994 discovered how a quantum computer could break RSA, pointed this out that same night:

<figure class="tweet"><blockquote lang="en">There are rumors that AI has found one. I can’t find any real evidence for this, though. If the AI companies wanted to demonstrate that they had a fast factoring algorithm without giving away any details about it, they could do it pretty easily.</blockquote><figcaption><span>Peter Shor (@PeterShor1)</span> · <a href="https://x.com/PeterShor1/status/2127191261425639762" rel="noopener">30 November 2026</a></figcaption></figure>

<figure class="pull"><blockquote><p>If the AI companies wanted to demonstrate that they had a fast factoring algorithm without giving away any details about it, they could do it pretty easily.</p></blockquote><figcaption>Peter Shor, on X</figcaption></figure>

Nobody has done it. Moxie Marlinspike, the creator of [Signal](https://signal.org/), summed it up with caution:

<figure class="tweet"><blockquote lang="en">Even with everything that has happened in math recently, and even with all the rumors, I think I’d be surprised if LLMs broke RSA.</blockquote><figcaption><span>Moxie Marlinspike (@moxie)</span> · <a href="https://x.com/moxie/status/2127124315019903338" rel="noopener">29 November 2026</a></figcaption></figure>

## What has really happened

On 30 November Anthropic published four theoretical studies, found with the help of its models. They are not about RSA but about «lattices», the mathematics on which the new cryptography is based, the kind being installed for when quantum computers arrive. It is a serious result, but a paper one: it would need a quantum computer that does not exist and only works at sizes far larger than those in use. Experts who do not work for Anthropic confirmed it: a [group of 21 cryptographers](https://cirg.org/statements/1/), [Trail of Bits](https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/), [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) and the [British cyber security centre](https://www.itpro.com/cybersecurity/encryption/anthropic-research-does-not-threaten-post-quantum-cryptography-says-ncsc). **The new cryptography is still secure.**

<figure class="pull"><blockquote><p>It would need a quantum computer that does not exist and only works at sizes far larger than those in use.</p></blockquote></figure>

The most serious news came on 2 December. The [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) and two other United States agencies said that AI companies had told them about discoveries affecting part of the cryptography in use, although they are not, in the agencies’ words, «an immediate and widespread threat». Even so, they asked national security systems to move to the new cryptography now because, as [Xataka](https://www.xataka.com/seguridad/nsa-pide-migrar-inmediatamente-a-criptografia-poscuantica-apple-openai-anthropic-otras-tecnologicas-estan-acuerdo) reported (in Spanish), «adversaries are already collecting encrypted information to decrypt it when the capabilities are available». Eight big tech companies, from Apple to Google by way of Anthropic and OpenAI, backed the alert. Which algorithm exactly is causing concern has not been said, although according to the Financial Times ([summary in Decrypt](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption)) it is not RSA-2048.

And yes, there are records, but smaller ones: in September, with the help of AI and graphics cards, a [896-bit](https://en.wikipedia.org/wiki/RSA_numbers) RSA key was broken. It is a milestone, but RSA-2048 is still very, very far away.

## Why the hurry

If nothing is broken, why so much urgency? Because of a tactic with its own name: «harvest now, decrypt later». Someone can store encrypted data today and wait until they have a quantum computer to open it. For anything that must stay secret for the next ten or fifteen years, the problem has already begun.

What is more, each year less machine is needed. In 2019 it was estimated that breaking RSA-2048 would need about 20 million qubits; in 2025 Craig Gidney (Google) brought the figure down to [under a million](https://arxiv.org/abs/2505.15917). They are still paper calculations, but AI speeds up research and makes the calendar run faster. And the 1024-bit RSA keys still left in old systems are already considered weak against anyone with plenty of resources.

There is also an unknown: what exactly worried the NSA. Experts such as [Bruce Schneier](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) suspect a widely used elliptic curve (P-256), but that is a suspicion, not a fact. Until it is published, nobody outside can check it.

## The United States calendar

The date that gets mentioned, 2035, is the right one, but it is not the only one. These dates bind the federal government and its suppliers, not you or most companies; even so, what NIST (the US standards body) decides ends up setting the pace for almost the whole industry. Google, for example, has set itself 2029 as its target.

The road is a long one. In May 2022 the White House set 2035 as the goal with the [national security memorandum NSM-10](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/), and in September the NSA presented CNSA 2.0, the algorithms its systems will have to use. In August 2024 NIST published [the first three post-quantum standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), so there is now something to replace RSA with. This year the mandatory dates arrived: in June, [executive order 14412](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) and the Office of Management and Budget’s [memorandum M-26-15](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf), which splits the migration into five phases; in October, NIST set a retirement date for RSA in its [IR 8547](https://csrc.nist.gov/pubs/ir/8547/final). This is what lies ahead:

<luz-timeline aria-label="What lies ahead in the United States for the move to post-quantum cryptography, from today to 2035">
<ol class="luz-timeline"><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-12-02">Now</time><p class="luz-timeline__title">The 2 December alert</p><p class="luz-timeline__text">The NSA, CISA and the Office of the National Cyber Director ask national security systems to speed up the transition «immediately».</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2027-01-01">1 January 2027</time><p class="luz-timeline__title">New purchases</p><p class="luz-timeline__text">All new equipment bought for national security systems must meet CNSA 2.0, the algorithms the NSA requires.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2030-12-31">31 December 2030</time><p class="luz-timeline__title">Keys of the critical systems</p><p class="luz-timeline__text">The most sensitive federal systems must use post-quantum cryptography to exchange keys (order 14412). That year NIST stops recommending RSA.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2031-12-31">31 December 2031</time><p class="luz-timeline__title">Signatures</p><p class="luz-timeline__text">Those same systems must also move their digital signatures to post-quantum cryptography.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2033">2033</time><p class="luz-timeline__title">Only new algorithms at the NSA</p><p class="luz-timeline__text">National security browsers, servers, cloud services and operating systems must use CNSA 2.0 algorithms only.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2035">2035</time><p class="luz-timeline__title">End of the migration</p><p class="luz-timeline__text">Last phase of M-26-15: the rest of the federal systems. And NIST bans RSA and elliptic curves in its standards.</p></li></ol>
</luz-timeline>

## What does the European Union say about this?

The European Union has not published any alert of its own, but its position is the same one it has held for years: **change your cryptography on a schedule, without panic**. There are three things to know.

**A calendar that already existed.** In April 2024 the European Commission recommended that EU countries [coordinate the move to post-quantum cryptography](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024H1101) (Recommendation 2024/1101). In June 2025 the Member States, supported by the Commission, [agreed a roadmap](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography): start changing before the end of 2026, have the highest-risk cases protected, critical infrastructure included, by the end of 2030 at the latest, and finish the rest by around 2035. It is a recommendation, not a law, and the NSA alert has not changed it. This is what lies ahead:

<luz-timeline layout="vertical" aria-label="The European Union's roadmap to post-quantum cryptography, from today to 2035">
<ol class="luz-timeline"><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-11-25">Now</time><p class="luz-timeline__title">The Quantum Act on the table</p><p class="luz-timeline__text">The Commission has presented its draft law, which could make the roadmap’s deadlines compulsory. Parliament and the Member States still have to debate it.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2026-12-31">End of 2026</time><p class="luz-timeline__title">First steps</p><p class="luz-timeline__text">All Member States should have started the transition by now: national plans, an inventory of where cryptography is used and first pilots.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2030-12-31">End of 2030</time><p class="luz-timeline__title">The highest-risk cases</p><p class="luz-timeline__text">High-risk use cases, critical infrastructure included (energy, health, finance, transport), must have moved to the new cryptography «at the latest» by then.</p></li><li class="luz-timeline__item"><time class="luz-timeline__date" datetime="2035-12-31">End of 2035</time><p class="luz-timeline__title">The rest</p><p class="luz-timeline__text">Medium-risk cases, and low-risk ones «as far as feasible», complete the migration.</p></li></ol>
</luz-timeline>

**A reaction to the US alert.** According to the news agency AP, as reported by [Proceso](https://www.proceso.com.mx/internacional/2026/12/3/gigantes-de-ia-apoyan-llamado-de-eu-a-mejorar-cifrado-ante-el-temor-de-futuros-ciberataques-384783.html) (in Spanish), the Commission said it shared the NSA’s concerns. Its spokesperson, Thomas Regnier, said: «We are working to protect our most critical infrastructure and systems», and added that the proposal for new rules the Commission is preparing will be built on post-quantum cryptography.

**A law on the way.** That proposal is the Quantum Act, which the Commission presented on 25 November, before the rumour broke. According to [El Español](https://www.elespanol.com/invertia/disruptores/politica-digital/europa/20261125/quantum-act-contratacion-publica-reservada-empresas-europeas-miles-cubits-logicos/1003744469574_0.html) (in Spanish), it would allow the Commission to set binding deadlines and would require public purchases in critical sectors to ask for solutions ready for post-quantum cryptography. It is still a proposal: Parliament and the Member States have yet to debate it.

Among the countries, France’s ANSSI, the national cyber security agency, [published its assessment](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/) of what AI has done. According to [Le Monde Informatique](https://www.lemondeinformatique.fr/cybersecurite-conformite/ia-et-cryptographie-l-anssi-maintient-le-cap-sur-2030) (in French), it sees no immediate practical threat and maintains its recommendation to migrate sensitive systems before the end of 2030. Germany’s BSI, after saying it was looking into the rumour, treated it as unconfirmed and advised moving to the new cryptography as soon as possible.

## What is smoke

The claim that «AI has broken all of the internet’s encryption» is false: a rumour, some theoretical studies about something else and a record with small keys got mixed together. Nor is there any attack under way against your accounts, your messages or your cryptocurrencies. Bitcoin, besides, does not use RSA. The cryptographer Nadim Kobeissi, who had read the studies before they were published, wanted to make that clear to calm the panic:

<figure class="tweet"><blockquote lang="en">In order to help defuse economic uncertainty, which I think is a responsible thing to do, I will further disclose that I do not believe that this result affects major cryptocurrencies like Bitcoin or Ethereum as they are deployed today.</blockquote><figcaption><span>Nadim Kobeissi (@kaepora)</span> · <a href="https://x.com/kaepora/status/2127377768606232665" rel="noopener">30 November 2026</a></figcaption></figure>

And beware of what follows every scare: emails and messages about an «urgent post-quantum update». Neither your bank nor any app will ask you to install anything or hand over your passwords because of this.

## What you can do

Nothing special. Keep your phone, computer and browser up to date: changes to cryptography arrive with updates, without you having to do anything. It is the same advice given by [Infobae](https://www.infobae.com/tecno/2026/12/03/que-es-la-criptografia-poscuantica-y-que-puede-hacer-un-usuario-para-proteger-sus-datos/) (in Spanish), which also explains which services already use it. And distrust any message that uses this news to rush you. If you are in doubt about one and you are in Spain, call **017** for free, the [INCIBE cyber security helpline](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad) (in Spanish).

## Sources

In Spanish:

- El Español: [Quantum Act: contratación pública reservada a empresas europeas y miles de cúbits lógicos en 2035](https://www.elespanol.com/invertia/disruptores/politica-digital/europa/20261125/quantum-act-contratacion-publica-reservada-empresas-europeas-miles-cubits-logicos/1003744469574_0.html) (25 Nov. 2026).
- Proceso (AP): [Gigantes de IA apoyan llamado de EU a mejorar cifrado ante el temor de futuros ciberataques](https://www.proceso.com.mx/internacional/2026/12/3/gigantes-de-ia-apoyan-llamado-de-eu-a-mejorar-cifrado-ante-el-temor-de-futuros-ciberataques-384783.html) (3 Dec. 2026).
- Xataka: [La NSA pide migrar «inmediatamente» a una criptografía poscuántica](https://www.xataka.com/seguridad/nsa-pide-migrar-inmediatamente-a-criptografia-poscuantica-apple-openai-anthropic-otras-tecnologicas-estan-acuerdo) (3 Dec. 2026).
- Infobae: [Qué es la criptografía poscuántica y qué puede hacer un usuario para proteger sus datos](https://www.infobae.com/tecno/2026/12/03/que-es-la-criptografia-poscuantica-y-que-puede-hacer-un-usuario-para-proteger-sus-datos/) (3 Dec. 2026).

In English (and two in French):

- European Commission: [Recommendation (EU) 2024/1101](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32024H1101), on a Coordinated Implementation Roadmap for the transition to post-quantum cryptography (11 Apr. 2024).
- Cryptography Incident Review Group: [Initial Assessment of Anthropic's Findings on Lattice Cryptography](https://cirg.org/statements/1/) (30 Nov. 2026).
- Trail of Bits: [Answering your questions about Anthropic's lattice cryptography results](https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/) (1 Dec. 2026).
- Cloudflare: [Post-quantum cryptography is still safe](https://blog.cloudflare.com/pq-is-still-safe/) (1 Dec. 2026).
- NSA: [NSA Advises Immediate Transition to Post-Quantum Cryptography](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) (2 Dec. 2026).
- ITPro: [Anthropic research does not threaten post-quantum cryptography, says NCSC](https://www.itpro.com/cybersecurity/encryption/anthropic-research-does-not-threaten-post-quantum-cryptography-says-ncsc) (2 Dec. 2026).
- Decrypt, on the Financial Times: [OpenAI and Anthropic haven't broken RSA encryption](https://decrypt.co/384540/your-coins-are-fine-openai-anthropic-havent-broken-encryption) (3 Dec. 2026).
- Bruce Schneier: [NSA Urging Rapid Transition to Post-Quantum Cryptography](https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html) (3 Dec. 2026).
- European Commission: [EU reinforces its cybersecurity with post-quantum cryptography](https://digital-strategy.ec.europa.eu/en/news/eu-reinforces-its-cybersecurity-post-quantum-cryptography) (23 Jun. 2025).
- ANSSI (in French): [Avis de l'ANSSI sur les avancées permises par l'IA et leur impact sur la cryptographie](https://cyber.gouv.fr/actualites/avis-de-lanssi-sur-avancees-permises-par-lia-et-leur-impact-sur-la-cryptographie/) (4 Dec. 2026).
- Le Monde Informatique (in French): [IA et cryptographie : l'ANSSI appelle à accélérer la transition post-quantique](https://www.lemondeinformatique.fr/cybersecurite-conformite/ia-et-cryptographie-l-anssi-maintient-le-cap-sur-2030) (4 Dec. 2026).
- White House: [executive order 14412, Securing the Nation Against Advanced Cryptographic Attacks](https://www.federalregister.gov/documents/2026/06/25/2026-12909/securing-the-nation-against-advanced-cryptographic-attacks) (22 Jun. 2026).
- OMB: [M-26-15, Execution of the Migration to Post-Quantum Cryptography](https://www.whitehouse.gov/wp-content/uploads/2026/06/M-26-15-Execution-of-the-Migration-to-Post-Quantum-Cryptography.pdf) (24 Jun. 2026).
- NIST: [IR 8547, Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final) (27 Oct. 2026).
- White House: [National Security Memorandum 10](https://bidenwhitehouse.archives.gov/briefing-room/statements-releases/2022/05/04/national-security-memorandum-on-promoting-united-states-leadership-in-quantum-computing-while-mitigating-risks-to-vulnerable-cryptographic-systems/) (4 May 2022).
- Craig Gidney: [How to factor 2048 bit RSA integers with less than a million noisy qubits](https://arxiv.org/abs/2505.15917) (2025).
- Wikipedia: [RSA numbers](https://en.wikipedia.org/wiki/RSA_numbers), the challenge numbers and who has broken them.

## Learn more

- [INCIBE, notices for citizens](https://www.incibe.es/ciudadania/avisos): the scams going round now (in Spanish).
- [INCIBE, 017 line](https://www.incibe.es/linea-de-ayuda-en-ciberseguridad): free, confidential help if something suspicious reaches you (in Spanish).
- [NIST, post-quantum cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography): the new standards and why they are changing.
- [NCSC, post-quantum migration timelines](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines): the deadlines the United Kingdom recommends.

*Reviewed on 6 December 2026. This is a developing story: details may change.*

## Update (23 December 2026)

Two videos on the subject, in Spanish: one by midudev and one by Pelado Nerd.

<figure class="video"><yt-facade video="GXpm9qKXmRs" title="Una IA encontró un error en la criptografía del futuro"><a href="https://www.youtube.com/watch?v=GXpm9qKXmRs" rel="noopener"><span class="video__title">Una IA encontró un error en la criptografía del futuro</span><span class="video__go">Watch on YouTube ↗</span></a></yt-facade></figure>

<figure class="video"><yt-facade video="Py19izduL9c" title="Todo lo que tenés que saber sobre el crackeo a RSA está en este video"><a href="https://www.youtube.com/watch?v=Py19izduL9c" rel="noopener"><span class="video__title">Todo lo que tenés que saber sobre el crackeo a RSA está en este video</span><span class="video__go">Watch on YouTube ↗</span></a></yt-facade></figure>
