# Contrôle qualité : ce que mesurent l'œil et l'oreille

`scripts/controle_qualite.py` mesure ce qu'un spectateur verrait ou entendrait de travers. Il rend des alertes à regarder sur des planches. Ce n'est pas un verdict.

## 1. L'œil (5 images par seconde, pleine définition pour lire)
- **Coupes** : `hf measure cuts` (HyperFrames) s'il est installé, qui met à part les flashs et les filés voulus. Sinon, la détection de scène de ffmpeg. Le rapport donne aussi les coupes par minute et la part du temps avec un visage visible (YuNet).
- **Noirs** : rien de visible, c'est-à-dire 99,5e centile de luma < 28 et moyenne < 14. Une carte sombre avec un texte n'est pas un noir.
- **Flashs** : simple information, pour vérifier qu'ils sont voulus.
- **Plans immobiles ≥ 3 s**. Une référence YouTube mesurée tient au plus 2,2 s une image fixe.
- **À-coups dans un plan** : saut d'image qui n'est ni une coupe, ni un flash, ni un effet.
- **Textes** :
  - détection PP-OCRv3 (`models/texte/det.onnx`), retenue si la confiance est ≥ 0,9, si le texte est 1,5 fois plus large que haut et assez grand. Ce filtre enlève les faux textes vus sur les sourcils et les yeux ;
  - lecture PP-OCRv5 latin (Apache-2.0), qui lit le français avec les accents.
- **Texte sur les yeux ou la bouche** : zone qui va des sourcils (yeux − 18 % de la hauteur du visage) à la bouche (+ 8 %). Un texte au-dessus de la tête ne compte pas.
- **Texte coupé par le bord** pendant 1 s ou plus.
- **Mots à l'écran hors dictionnaire** (`pyspellchecker`, français et anglais), relus sur trois variantes de la vignette et restés au moins 0,4 s à l'écran.
  - Pas signalé s'il est coupé par le bord ou en cours de frappe (le mot complet s'affiche dans les 3 s).
  - Un mot en capitales ou à majuscule initiale (marque, lieu, sigle) n'est signalé que s'il ressemble à un mot dit.
- **Textes contre la voix** : chaque mot lu est apparié au mot dit (Whisper) dans une fenêtre de ± 4 s.
  - Le rapport donne l'avance médiane du texte sur la parole (référence YouTube : 0,4 à 0,6 s avant le mot).
  - Il liste les textes posés **0,3 à 0,7 s après** le mot. L'échantillonnage retarde déjà de 0,2 s au plus ; au-delà de 0,7 s, c'est un rappel voulu.
- **Phrases non dites trop brèves** : lignes de 4 mots ou plus en gros texte, 40 caractères ou plus, affichées moins de 40 % du temps de lecture à 15 caractères par seconde. La miniature en première image est ignorée.
- **Avec `--tiktok`** : texte dans les 14 % du bas, ou dans la colonne d'icônes de droite (12 % de large, entre 45 et 86 % de la hauteur).

## 2. L'oreille
- **Mix** : loudness intégrée, LRA, crête vraie et saturations. Alerte au-delà de ± 1 LU de −14 LUFS, au-dessus de −1 dBTP, ou à la moindre saturation.
- **Voix et reste** :
  - la voix est recalée sur le mix par corrélation : le codeur AAC décale de quelques millisecondes et casse sinon toute la soustraction ;
  - les gains sont trouvés par moindres carrés ;
  - une corrélation sous 0,7 veut dire que la voix fournie n'est pas celle du mix.
- **Tapis sous la voix**, par tranche de 30 s : médiane du reste (musique et bruitages) pendant la parole.
- **Sons trop forts** pendant la parole, d'après les seuils du style.
- **Présence 2–5 kHz couverte** : le reste dépasse la voix − 3 dB dans la bande des consonnes. C'est une information.
- **Noirs où le son continue** : médiane momentanée au-dessus de −35 LUFS au cœur du noir.
- **Plan des sons** (`--plan`, JSON `{"sons": [{"son", "t", "niveau"}]}`, niveau visé en LU par rapport à la voix) :
  - chaque son est comparé au tapis local (20e centile du reste sur ± 2 s) ;
  - alerte s'il en sort de **moins de 2 LU** ;
  - alerte s'il reste **à plus de 4 LU sous son niveau visé** ;
  - alerte s'il est trop fort sur la voix.
- **Mots couverts** : Whisper transcrit la voix seule puis le mix. Un mot perdu dans le mix compte si un son monte à moins de 6 LU de la voix à cet instant.
- **Familles de sons** (YAMNet) : parole, musique et silence seulement. Les classes fines sont fausses sur les sons de design (un stylo devient un chien, une machine à écrire un appareil photo).

## 3. Étalonnage
L'outil a été étalonné sur quatre vidéos : un exercice de 60 s validé, une pub TikTok validée, 75 s d'une référence YouTube, et un clip piégé de 20 s où des défauts ont été posés exprès. **Tous les défauts posés ont été trouvés** : faute d'orthographe à l'écran, texte sur les yeux, texte coupé par les bords, noir avec le son, musique 4,6 LU sous la voix, impact sur la parole, saturation. Sur la pub, `--tiktok` a trouvé une vraie erreur : la fin d'une ligne de la carte de fin passait sous la colonne d'icônes.

**Faux positifs corrigés pendant l'étalonnage** : à ne pas réintroduire.
- Les cartes sombres comptées comme des noirs : il faut un critère de luma maximale.
- La voix non recalée : le tapis apparaissait à +44 LU.
- Les sourcils lus comme du texte : il faut une confiance ≥ 0,9 et un format plus large que haut.
- L'interface d'une capture d'écran prise pour une phrase à lire.
- Les mots en cours de frappe et les sigles.
- Les flous de bougé lus comme des fautes.
- Les mots qui reformulent la voix (« toutes » écrit contre « tous » dit).
- Les retards de 0,2 s dus à l'échantillonnage.
- Les drops voulus d'une pub : c'est le rôle de `--style pub`.

## 4. Ce que l'outil ne voit pas
- **Les accords et les homophones**. Attention aux textes tapés lettre par lettre : l'OCR peut lire un mot en pleine frappe et faire croire à une faute. Avant de signaler une faute, vérifier le texte final, dans la source ou sur la dernière image du texte.
- **Le goût** : le choix d'une musique, l'émotion d'un plan, le rythme qui respire.
- **Une image sautée** de plusieurs images, comptée comme une coupe.
- **Un son masqué par le mot sur lequel il tombe, ou perdu au téléphone** : l'outil compare chaque son à la musique et à la voix intégrée, pas au mot ni à ce qu'en rend un haut-parleur de téléphone (passe-haut à 250 Hz et mono).
- **Les lettres manuscrites décoratives**, que l'OCR lit mal ; elles ne sont signalées que si la mauvaise lecture se confirme.
