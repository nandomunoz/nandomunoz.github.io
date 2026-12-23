---
title: "Facebook reads your wallet, not your mind"
excerpt: "They say Meta's AI can now read minds. It isn't true, and Meta says so itself. What it can do, what it can't and how hype in a lab coat goes viral."
date: "2027-01-05"
category: "codigo-y-gestion"
tags: ["inteligencia-artificial","neurociencia","privacidad"]
lang: "en"
translated: true
original: "https://nandomunoz.com/blog/facebook-te-lee-la-cartera-no-la-mente/"
cover: {"src":"./cover.jpg","tone":"./cover.tone.webp","w":1600,"h":900,"alt":"Close-up of a person in profile wearing a white electroencephalography cap full of electrodes with grey wires coming out of them, plus one more electrode stuck next to the eye","credit":"Chris Hope, <a href=\"https://creativecommons.org/licenses/by/2.0/\" rel=\"noopener\">CC BY 2.0</a>, via <a href=\"https://commons.wikimedia.org/wiki/File:EEG_Recording_Cap.jpg\" rel=\"noopener\">Wikimedia Commons</a> (cropped). An electroencephalography cap, one of the ways of measuring brain activity."}
---

Picture a family meal over the holidays. Somewhere between the coffee and the Three Kings cake, someone puts their phone on the table and says: «Facebook can read your mind now. I saw it in a video». Silence. Your aunt eyes her phone with suspicion. Your cousin tries not to think about anything, just in case.

Relax, your cousin can start thinking again. In December there were videos and headlines saying that Meta, the owner of Facebook, Instagram and WhatsApp, had built an artificial intelligence that reads minds. **It hasn't.** It has built something else, something genuinely interesting, and it has put in writing that it does not read thoughts.

The wallet is another story. Meta lives on advertising, and [its own privacy policy](https://www.facebook.com/privacy/policy/) says it collects what you look at, what you tap and data about your purchases passed on by other companies. It does not need your brain to know you want a pair of trainers. It is enough that you have been looking at them for three days.

## The short answer

<figure class="table"><div class="scroll" tabindex="0" role="region" aria-label="What Meta's AI can and cannot do today"><table>
<thead><tr><th scope="col">Can it…?</th><th scope="col">Today</th><th scope="col">The small print</th></tr></thead>
<tbody>
<tr><td>Recognise which scene of a film you are watching</td><td>Yes, quite well</td><td>Inside a hospital scanner, with your cooperation and after many hours of recording</td></tr>
<tr><td>Guess what you are typing</td><td>Partly</td><td>With a huge machine in a lab, and while you really are moving your fingers</td></tr>
<tr><td>Know what you think, remember or plan</td><td>No</td><td>Meta says explicitly that its system does not recover that</td></tr>
<tr><td>Do it from a distance or without you noticing</td><td>No</td><td>The film part needs a scanner weighing tonnes, and your cooperation</td></tr>
<tr><td>Diagnose ADHD, autism or dementia</td><td>No</td><td>Meta leaves diagnosis out of the intended uses</td></tr>
</tbody></table></div><figcaption><em>What Meta's AI can and cannot do today</em></figcaption></figure>

If you are in a hurry, you can go back to the cake. If you want to know why, read on, because this is the good part.

## What Meta has actually done

These are two different pieces of work that YouTubers and viral news stories tend to mix up.

The first is called [*Universal Brain Model*](https://raw.githubusercontent.com/facebookresearch/universal-brain/main/paper/universal_brain_model.pdf). It is a program that has «studied» 113,100 hours of brain recordings, almost thirteen years non-stop, from more than 35,000 people. It learns through a game: three quarters of the recording are hidden and it has to guess what is missing. It is like hearing a song in pieces and having to complete it. After enough songs, you get the hang of how music works.

The second is the one in the viral videos, the [*Brain Perception Decoder*](https://raw.githubusercontent.com/facebookresearch/brain-perception-decoder/main/paper/brain_perception_decoder.pdf). Meta used the recordings of a Canadian project: four people lying in an MRI scanner, about 65 hours each, mostly watching *Friends*. Six seasons. Some people have done the same on their sofa and nobody has published a paper about them.

While they watched, the scanner measured how the oxygen in the blood in their brains changed. It does not measure thoughts, or even neurons directly: it is like trying to follow a match from the bar's kitchen, going only by the beers people order. You can tell something has happened, a few seconds late.

Even so, it works. In a test that matches brains to scenes, where pure chance scores 0.50 and perfection is 1, the system scored 0.94 on video with a film it had not used for training. Careful: that is not «it gets 94% of what you think right». The system ranks every moment of the film, from the one that best fits your brain to the one that fits worst, and the true one comes, on average, ahead of 94% of the rest. Very high up, though not always first.

And now, the sentence that did not make the headlines. According to Meta's paper, the system recovers the films people are watching and not what they privately think, intend or recall:

<figure class="pull"><blockquote><p>Rather than what they privately think, intend or recall.</p></blockquote><figcaption>From Meta's paper on the <em>Brain Perception Decoder</em></figcaption></figure>

In other words: **it guesses what you see, not what you think**.

## The hype, piece by piece

Part of it comes from the headlines. Between «it recognises the scene a volunteer is watching in a scanner» and «it reads your mind» there is the same distance as between recognising a song on the radio and knowing why it makes you cry.

But Meta has chipped in too, and it is worth saying:

- **The name.** Calling it «universal» is quite a claim. Blake Richards, a researcher at McGill University who also works at Google, told [*The Transmitter*](https://www.thetransmitter.org/systems-neuroscience/brain-foundation-model-cuts-across-multiple-modalities/) that «it is by no means a universal brain model».
- **The shop window.** The reconstructions shown in the paper come from averaging the brains of the four volunteers and are hand-picked, several of them by eye from among the best. The scores were calculated person by person. The paper says all of this, but it does not make it into a one-minute video.

<figure class="pull"><blockquote><p><strong>The exam is still pending.</strong> Both works are public drafts: independent scientists have not yet reviewed them for a journal.</p></blockquote></figure>

None of this is cheating. It is like the burger on the menu: it exists, but that day they dolled it up for the photo.

## Four problems the headline skips

### 1. There is a light on in the kitchen

From the street you see a light on in your neighbour's kitchen. Are they cooking? Maybe. Or drinking water, or looking for their phone, or having an argument.

The brain is the same. One area takes part in many tasks, so seeing it active does not tell you which one it is doing. Scientists call this **reverse inference**, and the psychologist Russell Poldrack [put numbers on it in 2006](https://brainmapping.org/NITP/PNA/Readings/Poldrack2006.pdf). He took Broca's area, famous for language. If you start by betting 50% that someone is using language, seeing that area active only raises your bet to 69%. Better than a coin, but I would not accuse the neighbour of frying fish.

AI looks at many points at once and does better. The underlying problem remains: telling apart options someone has prepared is not the same as knowing what goes through your head on any given Tuesday.

### 2. The police sketch painted by Velázquez

A witness remembers little: a man, dark-haired, with a beard. They tell Velázquez, and Velázquez paints an impressive portrait, glint in the eyes and all. How much of that painting did the witness see, and how much did the painter add?

In Meta's videos, the brain is the witness and Velázquez is another AI, the kind that generates video. A general idea comes out of the head, and the AI turns it into sharp images, inventing whatever is missing. The paper says so itself: if you were watching a person sitting down, a «hallucinated» chair may appear, one nobody pulled out of your brain.

A 2024 study, [BrainBits](https://arxiv.org/pdf/2411.02783), measured something similar in another system that reconstructed images. Instead of the 14,000 brain points available, it was given a summary of just 50 numbers. It kept between 75% and 100% of its score, depending on how it was measured. With very little information from the brain, the images already looked great.

<figure class="pull"><blockquote><p>A prettier video does not mean they are reading you better. It may mean the painter is better.</p></blockquote></figure>

### 3. The hospital trap

Imagine an exam to detect a disease from brain images. It turns out that almost all the patients come from hospital A and almost all the healthy people from hospital B. A very clever, or very lazy, program learns to recognise the hospital and gets a good mark while knowing nothing about the disease.

It really happens, and here Meta deserves applause, because it checked and published it. With a widely used ADHD dataset, betting on the hospital alone, **without looking at the brain**, got 55.4% right, when chance is 50%. When the mix of patients and healthy people was balanced within each hospital, the trick stopped working. And Meta's model in that clean exam? 54%. The best of all those compared stayed at 60.7%. You cannot diagnose anyone with that.

Trouble with brain data goes back a long way. Years ago, some researchers put [a dead salmon](https://teenspecies.github.io/pdfs/NeuralCorrelates.pdf) in the scanner and showed it photos of people. And on the computer, areas of its brain «lit up», as if the fish were thinking. The trick? The scanner splits the brain into thousands of little dots and looks at each one separately. With so many, some seem to light up by pure chance, just as if you toss thousands of coins you are bound to get some run of heads. When the researchers demanded more proof from each dot to rule out chance, the «activity» vanished.

### 4. The knee that predicts rain

Some people know it is going to rain because their knee hurts. Suppose they are always right. Does that mean they understand the weather? No. And operating on the knee will not fix a drought.

This kind of AI finds coincidences: when the brain does this, the person is usually seeing that. It does not explain why, or what causes what. For that you have to intervene, for instance by stimulating an area, and see what changes. **Getting it right is not understanding.**

Besides, no two knees are alike. When the film system moved on to a new person with no adjustment, it kept only between 41% and 55% of its edge over chance. True, with 5% of that person's data it recovered a good part. But that person has to lie down in the scanner and do their bit.

The neuroscientist John Krakauer summed it up in [*The Transmitter*](https://www.thetransmitter.org/systems-neuroscience/brain-foundation-model-cuts-across-multiple-modalities/) with some bite: «I am not interested in the “Brain Olympics”».

## And in the future?

It is easy to get carried away here, or to turn gloomy. Better three drawers and no dates.

### Drawer 1: likely, because it is already under way

**Giving a voice back to those who have lost it.** It is the most moving thing in this whole field, and it is not about caps or scanners but implants. A man with ALS, with 256 electrodes placed in his brain, [managed to communicate with 97.5% of words correct](https://pubmed.ncbi.nlm.nih.gov/39141853/) for more than eight months. It requires surgery, and he was trying to speak: he wanted to be understood.

**Needing fewer hours in the scanner.** A team in Texas [managed in 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11903136/) to adapt its system to new people with about 70 minutes of data instead of some ten hours, though with around half the performance.

**Helping doctors review recordings.** In a test with 34 epilepsy patients, [Meta's model](https://raw.githubusercontent.com/facebookresearch/universal-brain/main/paper/universal_brain_model.pdf) detected on average 75% of each patient's seizures, against 60% for a specialised program, with the bar set at one false alarm per hour. Promising, but that is about 24 false alarms a day, and it was done on recordings already stored. It is still a long way from a hospital.

### Drawer 2: possible, but unproven

**Seeing what you imagine.** There are serious attempts. In [one test](https://arxiv.org/pdf/2506.06898v1) with imagined images, a person looking at the reconstruction picked which of two images was the original about 74% of the time, with the best methods. Chance is 50%. There is a signal, but there is no film.

**Listening to your inner voice.** In 2025, [a study](https://pmc.ncbi.nlm.nih.gov/articles/PMC12360486/) with four people with implants managed, in three of them, to decode sentences they said to themselves when asked to. With a large vocabulary, mind you, it got between one in four words and just over half of them wrong. And when they were thinking freely, no complete, intelligible sentences could be extracted. The authors even tried a mental password to switch the system on: «chittychittybangbang». Already safer than «1234».

### Drawer 3: no basis today

Reading your free thoughts from a phone, from a pair of glasses or from across the street. It is not a matter of waiting for the next update: the signals that can be measured from outside the head are weak, blurry or slow, and no AI can recover information the device never captured.

And if they force you? In [a 2023 experiment](https://www.nature.com/articles/s41593-023-01304-9), all the volunteers had to do was start naming animals in their heads for the system to stop following the story they were hearing. That said, the authors themselves warn that future systems might get round that defence. That is why it is worth talking about rights now.

## They cannot read your mind, but your data are yours

Not being able to read your thoughts does not mean it makes no difference who keeps your brain data. Headbands that measure brain activity are already on sale.

In Chile, former senator Guido Girardi bought one, made by Emotiv, and took the company to court. In August 2023, [the Supreme Court ordered](https://derechocienciaytecnologia.uc.cl/wp-content/uploads/2024/02/CS-105065-2023.pdf) it to delete whatever data of his it held. Emotiv, by the way, is listed among the collaborators on Meta's model.

In November 2025, [UNESCO](https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology) asked countries to treat brain data as sensitive, along with any other data that allows your mental state to be inferred. It is a recommendation, not a law. What is law is the European AI Act, which [bans using this technology to infer emotions](https://artificialintelligenceact.eu/article/5/) at work and in schools, except for medical or safety reasons.

Note the detail: it is not only about brain data. To suspect that you are sad, out of a salary or about to buy some trainers, the scanner is sometimes unnecessary. I wrote about that in [what your browser knows about you](/en/blog/tu-navegador-sabe-sobre-ti-mas-de-lo-que-crees/).

## To tell at your next meal

Meta has built a model that does not read minds, and it says so itself. It is good engineering, it can help science and it has very clear limits. The hype arrives when someone puts a lab coat and a capital-letter headline on it.

Next time someone says an AI reads minds, try three questions:

1. **What were they measuring?** What the person was seeing or typing, or what they were thinking on their own?
2. **How?** With an implant, a huge scanner or a phone? For how many hours and with how many people?
3. **Who has checked it,** apart from the people who did it?

With that you can take apart almost any video before the coffee goes cold. It guesses what you see, not what you think. Your cousin can relax.

**What is worth keeping an eye on is your wallet [when you connect it to Muse](https://www.youtube.com/watch?v=NP_7UH7_AfI).**
