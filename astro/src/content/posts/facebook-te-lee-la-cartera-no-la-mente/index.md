---
title: "Facebook te lee la cartera, no la mente"
excerpt: "Dicen que la IA de Meta ya lee la mente. No es verdad, y lo escribe la propia Meta. Qué puede hacer, qué no y cómo se viraliza el humo con bata de científico."
date: "2027-01-05"
category: "codigo-y-gestion"
tags: ["inteligencia-artificial","neurociencia","privacidad"]
lang: "es"
translated: false
original: "https://nandomunoz.com/blog/facebook-te-lee-la-cartera-no-la-mente/"
cover: {"src":"./cover.jpg","tone":"./cover.tone.webp","w":1600,"h":900,"alt":"Primer plano de una persona de perfil con un gorro blanco de electroencefalografía, lleno de electrodos de los que salen cables grises, y un electrodo más pegado junto al ojo","credit":"Chris Hope, <a href=\"https://creativecommons.org/licenses/by/2.0/\" rel=\"noopener\">CC BY 2.0</a>, vía <a href=\"https://commons.wikimedia.org/wiki/File:EEG_Recording_Cap.jpg\" rel=\"noopener\">Wikimedia Commons</a> (recortada). Un gorro de electroencefalografía, una de las formas de medir la actividad del cerebro."}
---

Imagina una comida familiar de estas fiestas. Entre el café y el roscón, alguien deja el móvil en la mesa y suelta: «Pues Facebook ya te lee la mente. Lo he visto en un vídeo». Se hace el silencio. Tu tía mira el teléfono con desconfianza. Tu primo intenta no pensar en nada, por si acaso.

Tranquilidad, que el primo puede volver a pensar. En diciembre circularon vídeos y titulares diciendo que Meta, la dueña de Facebook, Instagram y WhatsApp, había creado una inteligencia artificial que lee la mente. **No lo ha hecho.** Ha hecho otra cosa, interesante de verdad, y ha dejado por escrito que no lee pensamientos.

Lo de la cartera es otro cantar. Meta vive de la publicidad, y [su propia política de privacidad](https://www.facebook.com/privacy/policy/) cuenta que recoge lo que miras, lo que tocas y datos de tus compras que le pasan otras empresas. Para saber que quieres unas zapatillas no le hace falta tu cerebro. Le basta con que lleves tres días mirándolas.

## La respuesta corta

<figure class="table"><div class="scroll" tabindex="0" role="region" aria-label="Lo que la IA de Meta puede y no puede hacer hoy"><table>
<thead><tr><th scope="col">¿Puede…?</th><th scope="col">Hoy</th><th scope="col">La letra pequeña</th></tr></thead>
<tbody>
<tr><td>Reconocer qué escena de una película estás viendo</td><td>Sí, bastante bien</td><td>Dentro de un escáner de hospital, colaborando y tras muchas horas de grabación</td></tr>
<tr><td>Adivinar lo que estás tecleando</td><td>A medias</td><td>Con una máquina enorme en un laboratorio, y mientras mueves los dedos de verdad</td></tr>
<tr><td>Saber qué piensas, recuerdas o planeas</td><td>No</td><td>Meta dice expresamente que su sistema no recupera eso</td></tr>
<tr><td>Hacerlo a distancia o sin que te enteres</td><td>No</td><td>Para lo de las películas hacen falta un escáner que pesa toneladas y tu colaboración</td></tr>
<tr><td>Diagnosticar TDAH, autismo o demencia</td><td>No</td><td>Meta deja el diagnóstico fuera de los usos previstos</td></tr>
</tbody></table></div><figcaption><em>Lo que la IA de Meta puede y no puede hacer hoy</em></figcaption></figure>

Si tienes prisa, ya puedes volver al roscón. Si quieres saber por qué, sigue, que ahora viene lo bueno.

## Qué ha hecho Meta de verdad

Son dos trabajos distintos que los youtubers y las noticias virales suelen mezclar.

El primero se llama [*Universal Brain Model*](https://raw.githubusercontent.com/facebookresearch/universal-brain/main/paper/universal_brain_model.pdf). Es un programa que ha «estudiado» 113.100 horas de grabaciones de cerebros, casi trece años seguidos, de más de 35.000 personas. Aprende con un juego: le tapan tres cuartas partes de la grabación y tiene que adivinar lo que falta. Es como si te pusieran una canción a trozos y tuvieras que completarla. Con muchas canciones, acabas pillando cómo funciona la música.

El segundo es el de los vídeos virales, el [*Brain Perception Decoder*](https://raw.githubusercontent.com/facebookresearch/brain-perception-decoder/main/paper/brain_perception_decoder.pdf). Meta aprovechó las grabaciones de un proyecto canadiense: cuatro personas metidas en un escáner de resonancia magnética, unas 65 horas cada una, viendo sobre todo *Friends*. Seis temporadas. Hay gente que ha hecho lo mismo en el sofá y nadie le ha publicado un artículo.

Mientras miraban, el escáner medía cómo cambiaba el oxígeno de la sangre en su cerebro. No mide pensamientos, ni siquiera las neuronas directamente: es como intentar seguir un partido desde la cocina del bar, solo por las cervezas que van pidiendo. Te enteras de que ha pasado algo, y con unos segundos de retraso.

Aun así, funciona. En una prueba de emparejar cerebros y escenas, donde el puro azar saca un 0,50 y la perfección es un 1, el sistema sacó un 0,94 en vídeo con una película que no había usado para entrenar. Ojo, eso no es «acierta el 94 % de lo que piensas». El sistema ordena todos los momentos de la película, del que más encaja con tu cerebro al que menos, y el verdadero queda, de media, por delante del 94 % de los demás. Muy arriba, aunque no siempre el primero.

Y ahora, la frase que se quedó fuera de los titulares. Según el artículo de Meta, el sistema recupera las películas que la gente está viendo y no «lo que piensan, pretenden o recuerdan en privado»:

<figure class="pull"><blockquote><p>Rather than what they privately think, intend or recall.</p></blockquote><figcaption>Del artículo de Meta sobre el <em>Brain Perception Decoder</em></figcaption></figure>

Es decir: **adivina lo que ves, no lo que piensas**.

## El humo, por partes

Una parte lo ponen los titulares. Entre «reconoce la escena que ve un voluntario en un escáner» y «te lee la mente» hay la misma distancia que entre reconocer una canción por la radio y saber por qué te hace llorar.

Pero Meta también ha puesto su poquito, y conviene decirlo:

- **El nombre.** Llamarlo «universal» es mucho llamar. Blake Richards, investigador de la Universidad McGill que también trabaja en Google, dijo en [*The Transmitter*](https://www.thetransmitter.org/systems-neuroscience/brain-foundation-model-cuts-across-multiple-modalities/) que «no es en absoluto un modelo cerebral universal».
- **El escaparate.** Las reconstrucciones que enseña el artículo salen de promediar el cerebro de los cuatro voluntarios y están elegidas a mano, varias de ellas a ojo entre las mejores. Las notas sí se calcularon persona a persona. El artículo lo cuenta todo, pero eso en un vídeo de un minuto no sale.

<figure class="pull"><blockquote><p><strong>Falta el examen.</strong> Los dos trabajos son borradores públicos: todavía no los han revisado científicos independientes para una revista.</p></blockquote></figure>

Nada de esto es hacer trampas. Es como la hamburguesa de la carta: existe, pero ese día la pusieron guapa para la foto.

## Cuatro problemas que el titular se salta

### 1. Hay luz en la cocina

Ves desde la calle que hay luz en la cocina de tu vecino. ¿Está cocinando? Puede. O bebiendo agua, o buscando el móvil, o discutiendo.

Con el cerebro pasa igual. Una misma zona participa en muchas tareas, así que verla activa no te dice cuál está haciendo. Los científicos lo llaman **inferencia inversa**, y el psicólogo Russell Poldrack [le puso números en 2006](https://brainmapping.org/NITP/PNA/Readings/Poldrack2006.pdf). Tomó el área de Broca, famosa por el lenguaje. Si de entrada apuestas al 50 % a que alguien está usando el lenguaje, ver esa zona activa solo te sube la apuesta al 69 %. Mejor que una moneda, pero yo no acusaría al vecino de estar friendo pescado.

La IA mira muchos puntos a la vez y afina más. El problema de fondo sigue ahí: distinguir entre opciones que alguien ha preparado no es lo mismo que saber qué te pasa por la cabeza un martes cualquiera.

### 2. El retrato robot que pintó Velázquez

Un testigo recuerda poco: hombre, moreno, con barba. Se lo cuenta a Velázquez y Velázquez pinta un retrato impresionante, con su brillo en los ojos. ¿Cuánto de ese cuadro vio el testigo y cuánto puso el pintor?

En los vídeos de Meta, el cerebro es el testigo y Velázquez es otra IA, de las que generan vídeo. De la cabeza sale una idea general, y la IA la convierte en imágenes nítidas, inventando lo que falta. Lo cuenta el propio artículo: si estabas viendo a una persona sentada, puede aparecer una silla «alucinada», que nadie sacó de tu cerebro.

Un estudio de 2024, [BrainBits](https://arxiv.org/pdf/2411.02783), midió algo parecido en otro sistema que reconstruía imágenes. En lugar de los 14.000 puntos de cerebro disponibles, le dejaron un resumen de solo 50 números. Conservó entre el 75 % y el 100 % de su nota, según cómo se midiera. Con muy poca información del cerebro ya salían imágenes muy resultonas.

<figure class="pull"><blockquote><p>Que el vídeo sea más bonito no significa que te lean mejor. Puede significar que el pintor es mejor.</p></blockquote></figure>

### 3. La trampa del hospital

Imagina un examen para detectar una enfermedad a partir de imágenes del cerebro. Resulta que casi todos los enfermos vienen del hospital A y casi todos los sanos, del B. Un programa muy listo, o muy vago, aprende a reconocer el hospital y saca buena nota sin saber nada de la enfermedad.

Pasa de verdad, y aquí hay que aplaudir a Meta, porque lo comprobó y lo publicó. Con unos datos muy usados sobre TDAH, apostar solo por el hospital, **sin mirar el cerebro**, acertaba el 55,4 %, cuando el azar es el 50 %. Cuando se equilibró el reparto de enfermos y sanos dentro de cada hospital, el truco dejó de funcionar. ¿Y el modelo de Meta en ese examen limpio? Un 54 %. El mejor de todos los que compararon se quedó en el 60,7 %. Con eso no se diagnostica a nadie.

Los tropiezos con los datos del cerebro vienen de lejos. Hace años, unos investigadores metieron en el escáner [un salmón muerto](https://teenspecies.github.io/pdfs/NeuralCorrelates.pdf) y le enseñaron fotos de personas. Y en el ordenador aparecieron zonas del cerebro «encendidas», como si el pez estuviera pensando. ¿El truco? El escáner divide el cerebro en miles de puntitos y mira cada uno por separado. Con tantos, alguno parece encenderse por pura casualidad, igual que si lanzas miles de monedas alguna racha de caras seguidas te sale. Cuando los investigadores exigieron más pruebas a cada puntito para descartar la casualidad, la «actividad» desapareció.

### 4. La rodilla que predice la lluvia

Hay quien sabe que va a llover porque le duele la rodilla. Supongamos que acierta siempre. ¿Entiende por eso el tiempo? No. Y operarle la rodilla no arregla la sequía.

Este tipo de IA encuentra coincidencias: cuando el cerebro hace esto, la persona suele estar viendo aquello. No explica por qué, ni qué causa qué. Para eso hay que intervenir, por ejemplo estimulando una zona, y ver qué cambia. **Acertar no es entender.**

Además, cada rodilla es de su padre y de su madre. Cuando el sistema de las películas pasó a una persona nueva sin ningún ajuste, conservó solo entre el 41 % y el 55 % de su ventaja sobre el azar. Es verdad que con un 5 % de los datos de esa persona recuperaba buena parte. Pero esa persona tiene que tumbarse en el escáner y poner de su parte.

El neurocientífico John Krakauer lo resumió en [*The Transmitter*](https://www.thetransmitter.org/systems-neuroscience/brain-foundation-model-cuts-across-multiple-modalities/) con bastante guasa: «No me interesan las “Olimpiadas del Cerebro”».

## ¿Y en el futuro?

Aquí es fácil pasarse de flipado o de cenizo. Mejor en tres cajones y sin fechas.

### Cajón 1: probable, porque ya está en marcha

**Devolver la voz a quien la ha perdido.** Es lo más emocionante de todo este campo, y no va de gorros ni de escáneres, sino de implantes. Un hombre con ELA, con 256 electrodos colocados en el cerebro, [logró comunicarse con un 97,5 % de palabras correctas](https://pubmed.ncbi.nlm.nih.gov/39141853/) durante más de ocho meses. Requiere cirugía, y él intentaba hablar: quería que lo entendieran.

**Necesitar menos horas de escáner.** Un equipo de Texas [consiguió en 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC11903136/) adaptar su sistema a personas nuevas con unos 70 minutos de datos, en vez de unas diez horas, aunque con cerca de la mitad de rendimiento.

**Ayudar a los médicos a revisar grabaciones.** En una prueba con 34 pacientes con epilepsia, [el modelo de Meta](https://raw.githubusercontent.com/facebookresearch/universal-brain/main/paper/universal_brain_model.pdf) detectó de media el 75 % de las crisis de cada paciente, frente al 60 % de un programa especializado, con el listón puesto en una falsa alarma por hora. Promete, pero son unas 24 falsas alarmas al día, y se hizo con grabaciones ya guardadas. De ahí a un hospital queda un buen trecho.

### Cajón 2: posible, pero sin demostrar

**Ver lo que imaginas.** Hay intentos serios. En [una prueba](https://arxiv.org/pdf/2506.06898v1) con imágenes imaginadas, una persona que miraba la reconstrucción acertaba cuál de dos imágenes era la original cerca del 74 % de las veces, con los mejores métodos. El azar es el 50 %. Hay señal, pero no hay película.

**Escuchar tu voz interior.** En 2025, [un estudio](https://pmc.ncbi.nlm.nih.gov/articles/PMC12360486/) con cuatro personas con implantes consiguió, en tres de ellas, descifrar frases que se decían por dentro cuando se les pedía. Con un vocabulario amplio fallaba, eso sí, entre una de cada cuatro palabras y algo más de la mitad. Y cuando pensaban libremente, no se pudieron sacar frases completas e inteligibles. Los autores probaron incluso una contraseña mental para activar el sistema: «chittychittybangbang». Más segura que «1234» ya es.

### Cajón 3: hoy no hay base

Leerte pensamientos libres desde el móvil, desde unas gafas o desde la otra punta de la calle. No es cuestión de esperar a la próxima actualización: las señales que se pueden medir desde fuera de la cabeza son débiles, borrosas o lentas, y ninguna IA puede recuperar una información que el aparato no ha captado.

¿Y si te obligan? En [un experimento de 2023](https://www.nature.com/articles/s41593-023-01304-9), a los voluntarios les bastaba con ponerse a nombrar animales mentalmente para que el sistema dejara de seguir la historia que escuchaban. Eso sí, los mismos autores avisan de que los sistemas del futuro podrían saltarse esa defensa. Por eso conviene hablar ya de derechos.

## No te leen la mente, pero tus datos son tuyos

Que no te lean el pensamiento no significa que dé igual quién guarda los datos de tu cerebro. Ya se venden diademas que miden su actividad.

En Chile, el exsenador Guido Girardi compró una, de la marca Emotiv, y llevó a la empresa a los tribunales. En agosto de 2023, [la Corte Suprema ordenó](https://derechocienciaytecnologia.uc.cl/wp-content/uploads/2024/02/CS-105065-2023.pdf) eliminar los datos suyos que la compañía tuviera guardados. Emotiv, por cierto, figura entre los colaboradores del modelo de Meta.

En noviembre de 2025, la [UNESCO](https://www.unesco.org/en/legal-affairs/recommendation-ethics-neurotechnology) pidió a los países que traten como sensibles los datos del cerebro y también cualquier otro que permita deducir tu estado mental. Es una recomendación, no una ley. La que sí es ley es la europea de IA, que [prohíbe usar esta tecnología para deducir emociones](https://artificialintelligenceact.eu/article/5/) en el trabajo y en los centros educativos, salvo por motivos médicos o de seguridad.

Fíjate en el detalle: no habla solo de los datos del cerebro. Para sospechar que estás triste, sin un sueldo o a punto de comprarte unas zapatillas, a veces sobra el escáner. De eso hablé en [lo que tu navegador sabe sobre ti](/blog/tu-navegador-sabe-sobre-ti-mas-de-lo-que-crees/).

## Para contar en la próxima comida

Meta ha creado un modelo que no lee mentes, y lo dice ella misma. Es buena ingeniería, puede ayudar a la ciencia y tiene límites muy claros. El humo llega cuando a eso se le pone una bata de científico y un titular con mayúsculas.

La próxima vez que alguien diga que una IA lee la mente, prueba con tres preguntas:

1. **¿Qué medían?** ¿Lo que la persona veía o tecleaba, o lo que pensaba por su cuenta?
2. **¿Cómo?** ¿Con un implante, un escáner enorme o un móvil? ¿Cuántas horas y con cuánta gente?
3. **¿Quién lo ha comprobado,** aparte de quien lo ha hecho?

Con eso desmontas casi cualquier vídeo antes de que se enfríe el café. Adivina lo que ves, no lo que piensas. Tu primo puede estar tranquilo.

**Lo que sí conviene vigilar es la cartera [cuando la conectas con Muse](https://www.youtube.com/watch?v=NP_7UH7_AfI).**
