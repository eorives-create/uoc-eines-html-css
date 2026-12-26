# Recursos del portal

## Fotografies

Els JPEG originals es conserven a `src/img/`. Parcel genera amb Sharp les versions en JPEG i WebP de diferents mides. Les fotografies principals dels detalls tenen un retall horitzontal per a escriptori i un de vertical per a mòbil.

| Fitxer | Ús | Autoria i títol | Origen | Llicència |
| --- | --- | --- | --- | --- |
| `src/img/dorayaki-matcha.jpg` | Portada, categoria i dorayaki | Gu Ko · Close-up of Dorayaki with Matcha and Red Beans | [Pexels](https://www.pexels.com/photo/close-up-of-dorayaki-with-matcha-and-red-beans-31987438/) | [Pexels](https://www.pexels.com/license/) |
| `src/img/dorayaki-tall.jpg` | Dorayaki | Gu Ko · A Close-Up of Cutting Dorayaki, Japanese Sweet | [Pexels](https://www.pexels.com/photo/a-close-up-of-cutting-dorayaki-japanese-sweet-31987439/) | [Pexels](https://www.pexels.com/license/) |
| `src/img/dorayaki-matxa.jpg` | Dorayaki | Gu Ko · Japanese Dorayaki with Matcha Filling in Tokyo | [Pexels](https://www.pexels.com/photo/japanese-dorayaki-with-matcha-filling-in-tokyo-31987445/) | [Pexels](https://www.pexels.com/license/) |
| `src/img/dorayaki-farciment.jpg` | Dorayaki | Gu Ko · Japanese Dorayaki with Matcha and Red Bean Filling | [Pexels](https://www.pexels.com/photo/japanese-dorayaki-with-matcha-and-red-bean-filling-31987441/) | [Pexels](https://www.pexels.com/license/) |
| `src/img/daifuku.jpg` | Portada, categoria i daifuku | Jaonun · Japanese sweets, Mochi, Daifuku | [Pixabay](https://pixabay.com/photos/japanese-sweets-mochi-daifuku-6041177/) | [Pixabay](https://pixabay.com/service/license-summary/) |
| `src/img/daifuku-maduixa.jpg` | Daifuku | Jaonun · Japanese sweets, Mochi, Daifuku | [Pixabay](https://pixabay.com/photos/japanese-sweets-mochi-daifuku-6041179/) | [Pixabay](https://pixabay.com/service/license-summary/) |
| `src/img/daifuku-plat.jpg` | Daifuku | Han Sen · A Mochi With Strawberry | [Pexels](https://www.pexels.com/photo/a-mochi-with-strawberry-10676682/) | [Pexels](https://www.pexels.com/license/) |
| `src/img/matxa-pols.jpg` | Daifuku | Cup of Couple · Matcha Powder in a Bowl | [Pexels](https://www.pexels.com/photo/matcha-powder-in-a-bowl-8474099/) | [Pexels](https://www.pexels.com/license/) |

A la portada, la foto de Gu Ko té un retall esglaonat fet amb `clip-path`.

## Optimització de les fotografies

Mesures de la compilació de producció del 26 de desembre de 2026. Cada fila compara el JPEG original amb una versió WebP que utilitza el web. S’han triat les versions de 800 píxels d’amplada, excepte `dorayaki-matcha.jpg` i `daifuku.jpg`, de 680 píxels. Els pesos s’expressen en kB decimals, equivalents a 1.000 bytes.

| Fitxer original | Format original | Format nou | Mida nova | Original (kB) | WebP (kB) | Reducció |
| --- | --- | --- | --- | ---: | ---: | ---: |
| `dorayaki-matcha.jpg` | JPEG | WebP | 680 × 641 | 1.542,6 | 21,9 | 98,6% |
| `daifuku.jpg` | JPEG | WebP | 680 × 510 | 297,2 | 36,6 | 87,7% |
| `dorayaki-tall.jpg` | JPEG | WebP | 800 × 569 | 2.944,3 | 31,1 | 98,9% |
| `dorayaki-matxa.jpg` | JPEG | WebP | 800 × 1143 | 3.062,2 | 54,8 | 98,2% |
| `dorayaki-farciment.jpg` | JPEG | WebP | 800 × 537 | 2.944,8 | 29,3 | 99,0% |
| `daifuku-maduixa.jpg` | JPEG | WebP | 800 × 600 | 292,5 | 47,4 | 83,8% |
| `daifuku-plat.jpg` | JPEG | WebP | 800 × 532 | 994,2 | 31,1 | 96,9% |
| `matxa-pols.jpg` | JPEG | WebP | 800 × 533 | 2.212,5 | 24,8 | 98,9% |

La reducció inclou el canvi de dimensions, la compressió i el format. Els originals de més resolució són els que baixen més de pes. Les dues fotografies de Pixabay ja partien de 1.280 píxels d’amplada i tenen menys marge de reducció que les fotografies més grans.

Comparant JPEG i WebP amb les mateixes dimensions i qualitat configurada a 80, les versions WebP de la taula pesen entre un 12,9% i un 33,5% menys. En mides molt petites el resultat pot canviar: la fotografia de matxa de 180 píxels pesa 3,1 kB en JPEG i 3,3 kB en WebP.

Les ampliacions de les galeries utilitzen JPEG de 1.600 píxels d’amplada, o de 1.280 quan l’original ja té aquesta mida.

## Processament d’imatges

[Sharp](https://sharp.pixelplumbing.com/), de Lovell Fuller, amb llicència Apache-2.0. S’utilitza durant la compilació de Parcel per generar les variants de les fotografies.

## Il·lustració SVG

Tassa de matxa redibuixada amb Illustrator. El motiu del cor parteix de [Panda Matcha Logo Template](https://app.envato.com/graphic-templates/3af96535-11ec-47aa-9b95-c679d32e6f30), de Mihis_Design, un recurs amb [llicència d’Envato Elements](https://help.elements.envato.com/hc/en-us/articles/360000628966-Envato-Elements-License).

El dibuix és a `src/img/tassa-matxa.svg`.

El codi de partida és de l’efecte «Fade Cascade» de [Sketchvalley SVG Animation](https://sketchvalley.com/tools/svg-animation/).

## Informació sobre els dolços

- [Dorayakis](https://shop.ochiaipastisseria.com/ca/dorayakis), Pastisseria Takashi Ochiai. Forma i farciments.
- [Reportatge sobre els dorayakis d’Ochiai](https://beteve.cat/estils-de-vida/dorayakis-pastissets-takashi-ochiai/), Laura Suñol, betevé. Massa i elaboració a l’obrador.
- [Daifuku Anko](https://shop.ochiaipastisseria.com/ca/wagashi/daifuku-anko), Pastisseria Takashi Ochiai. Coberta i farcit de mongeta vermella.
- [Daifuku Matcha](https://shop.ochiaipastisseria.com/ca/wagashi/daifuku-matcha), Pastisseria Takashi Ochiai. Anko de mongeta blanca i matxa en pols.
- [Wagashi](https://shop.ochiaipastisseria.com/ca/wagashi), Pastisseria Takashi Ochiai. Font del text sobre el te de la portada.

## Vídeos

Els vídeos s’insereixen amb el reproductor de YouTube. Tenen àudio en castellà i subtítols automàtics. Els drets corresponen als canals.

- [Descubre el secreto para un Dorayaki Perfectos - ¡Receta Fácil!](https://www.youtube.com/watch?v=tK1KU0deRqg), Sal + Pimienta. Fitxa de dorayaki. [Recepta del canal](https://sal-pimienta.com/receta-dorayaki/).
- [Receta de Ichigo Daifuku Mochi](https://www.youtube.com/watch?v=RlxA1rA7O4E), Recetas Japonesas. Fitxa de daifuku. [Recepta del canal](https://www.recetasjaponesas.com/2009/04/mochi.html).

## Galeria

[baguetteBox.js](https://github.com/feimosi/baguetteBox.js), Marek Grzybek. [Llicència MIT](src/licenses/baguettebox.txt). Permet ampliar i recórrer les tres fotografies de cada galeria.

## Icones

[Bootstrap Icons](https://icons.getbootstrap.com/), The Bootstrap Authors. [Llicència MIT](src/licenses/bootstrap-icons.txt).

El text utilitza la tipografia del sistema del dispositiu.
