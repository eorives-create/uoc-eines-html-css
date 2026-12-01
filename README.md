# Dolços del Japó

Web en català sobre el dorayaki i el daifuku, amb fotografies, vídeos i un filtre per buscar-los pel nom. Projecte d’Eines HTML i CSS I de la UOC, continuat a la PAC 2.

## Treballar en local

Cal Node.js 22 o superior i npm. La versió indicada a `.nvmrc` és la 24.

Executa aquestes ordres des de la carpeta on hi ha `package.json`.

```sh
npm ci
npm start
```

Obre l’adreça que mostra Parcel al terminal, normalment `http://localhost:1234`. Deixa el terminal obert mentre treballes.

## Generar el web per publicar-lo

Atura el servidor amb Ctrl+C i executa aquesta ordre.

```sh
npm run build
```

El resultat es desa a `dist`. `netlify.toml` indica l’ordre de compilació, la carpeta que es publica i les rutes del web.

## On és cada cosa

| Carpeta o fitxer | Contingut |
| --- | --- |
| `src/*.html` | Les cinc pàgines |
| `src/partials/` | Capçalera i peu compartits |
| `src/css/styles.css` | Estils |
| `src/js/categoria.js` | Filtre pel nom del dolç |
| `src/js/galeria.js` | Ampliació de les fotografies |
| `src/img/` | Fotografies JPEG originals |
| `src/licenses/` | Llicències de la galeria i les icones |
| `.posthtmlrc` | Inclusió de la capçalera i el peu |
| `sharp.config.json` | Qualitat de les fotografies generades |

## Fotografies

Els originals es conserven a `src/img/`. En compilar, Parcel i Sharp generen les versions JPEG i WebP amb la qualitat configurada a 80.

`srcset` i `sizes` permeten triar una fotografia adequada a l’espai que ocupa. Als detalls, `picture` mostra un retall vertical en mòbil i un d’horitzontal en pantalles més amples. La fotografia petita de matxa ocupa 180 píxels d’amplada i té versions de 180 i 360 píxels per a densitats `1x` i `2x`.

Les galeries carreguen miniatures i obren un JPEG més gran quan les amplies. El JavaScript crea l’enllaç al voltant del `picture` sencer i manté el peu de foto amb els crèdits.

La taula de pesos, els autors i les fonts són a [RECURSOS.md](RECURSOS.md). Els crèdits també es poden consultar a `/links`.

## Paquets

Parcel compila el web. `posthtml-include` incorpora la capçalera i el peu, i Sharp processa les fotografies. `rimraf` neteja els fitxers generats i `npm-run-all` encadena les tasques.

`baguettebox.js` permet ampliar les fotografies i passar-les amb les fletxes. `bootstrap-icons` aporta les icones de cerca, llista i navegació.

`package-lock.json` fixa les versions resoltes. `node_modules`, `dist` i `.parcel-cache` estan exclosos de Git.
