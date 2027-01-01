# Piano Learn

Apprendre le piano dans le navigateur : https://chris-59.github.io/piano-learn/

## Ce que fait l'application

- **Morceaux** : 16 pièces du domaine public, à deux mains, en quatre niveaux, avec doigtés
- **Partition et notes qui descendent**, ensemble ou séparément
- **Quatre façons de travailler** : Écouter, Pas à pas (le morceau attend la bonne note), En rythme (précision du jeu), À l'oreille (dictée)
- Main gauche, main droite ou les deux ; l'autre main peut être jouée par l'application
- Tempo de 30 à 150 %, répétition d'un passage, métronome, décompte, transposition
- **Parcours** de 20 leçons avec étoiles, **Lecture** de notes sur la portée, **Jeu libre** avec nom des accords et enregistrement
- **Ajouter** un morceau : fichier MIDI, fichier audio ou micro (accords reconnus), ou saisie des notes
- **Éditeur** de notes, impression de la partition, export MIDI, sauvegarde et restauration
- Joue avec un clavier MIDI, un piano acoustique (par le micro), l'écran tactile, la souris ou le clavier de l'ordinateur
- S'installe comme une application et fonctionne hors ligne

Raccourcis : `Espace` lecture ou pause, `←` `→` mesure précédente ou suivante, `↑` `↓` octave du clavier de l'ordinateur, `Échap` retour.

## Fichiers

Aucune dépendance, aucune étape de construction.

| Fichier | Rôle |
| --- | --- |
| `songs.js`, `lessons.js` | morceaux et leçons |
| `fingering.js` | calcul des doigtés |
| `staff.js` | gravure de la partition |
| `player.js` | horloge, jugement du jeu, clavier, dessin |
| `edit.js` | éditeur de notes |
| `app.js` | pages, réglages, navigation |
| `audio.js` | son du piano, écoute au micro |
| `midi.js`, `transcribe.js`, `chords.js` | import MIDI, transcription, accords |
| `sw.js`, `manifest.webmanifest` | installation et mode hors ligne |

Après une modification, augmenter `?v=5` dans `index.html` et `sw.js`, ainsi que le nom du cache dans `sw.js`.

## Crédits

- Son : Salamander Grand Piano V3, Alexander Holm, CC BY 3.0 (échantillons raccourcis et convertis)
- Transcription : Basic Pitch, Spotify, et TensorFlow.js, Google, Apache 2.0 (`ia/`, chargé seulement à la première transcription)
- Police musicale : Bravura, Steinberg, SIL Open Font License
- Polices : Figtree et Old Standard TT, SIL Open Font License
