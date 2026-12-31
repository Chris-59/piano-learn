# 🎹 Piano Learn

Application web d'apprentissage du piano, inspirée de Synthesia : les notes tombent sur un
clavier virtuel avec la position des doigts (1 = pouce … 5 = auriculaire).

## Fonctionnalités

- Notes qui tombent façon Synthesia + doigt indiqué sur chaque note et sur la touche visée
- Modes : 🔊 Écouter, 🎯 Joue avec moi (score, combo, précision), 🎧 Dictée (écoute puis reproduis), 🎹 Jeu libre
- Bibliothèque de morceaux du domaine public (Au clair de la lune, Ode à la joie 2 mains, Menuet de Bach…)
- Ajout de morceaux personnalisés (format `Note:durée:main`, accords `C4+E4+G4:1:R`, pauses `R:2`)
- 🎼 **Transcription audio → partition** : importer un MP3/WAV **ou enregistrer depuis le micro** (ordinateur/téléphone), la mélodie est détectée en direct (YIN, note affichée en live) puis convertie en partition jouable
- Son de piano synthétisé (Web Audio), métronome, tempo réglable, jeu souris/tactile/clavier (A W S E D F T G Y H U J K)
- Inspiré d'Orfeo : import de fichiers **MIDI** (.mid), **nom d'accord en direct** (C, Am7, G7…), **boucle A-B** d'un passage, **count-in**, **transposition** ±6 demi-tons, répartition auto des mains

## Utilisation

Ouvrir `index.html` dans un navigateur, ou activer GitHub Pages (Settings → Pages → branche
concernée, dossier racine) pour obtenir une URL publique.

Aucune dépendance, aucun build : `index.html`, `style.css`, `app.js`, `songs.js`, `transcribe.js`.
