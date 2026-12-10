---
name: yeux-oreilles
description: Donne à Claude des yeux et des oreilles mesurés pour contrôler une vidéo montée avant de la montrer. Il ne peut ni regarder une vidéo en temps réel ni l'écouter ; ces outils mesurent à sa place ce qu'un spectateur verrait ou entendrait de travers (texte sur le visage, faute à l'écran, noir où le son continue, musique trop forte sous la voix, mot couvert par un bruitage, mix hors norme) et produisent des planches d'images à regarder. À utiliser après chaque rendu vidéo, avant de livrer, et pour analyser une vidéo de référence (coupes, mouvements de caméra, niveaux, bruitages, musique).
---

# Yeux et oreilles pour le montage vidéo

Claude ne voit pas une vidéo défiler et n'entend pas un mix. Ce skill remplace le regard et l'écoute par des mesures, puis lui donne des images fixes à regarder. Les sorties sont des **alertes**, pas des verdicts : le goût, l'émotion et le rythme qui respire restent jugés par l'humain qui a demandé la vidéo.

## Installation
`installer.sh` à la racine du dépôt crée l'environnement Python et télécharge les modèles dans `~/.cache/yeux-oreilles` (ou `$YEUX_OREILLES_DIR`). Il faut `ffmpeg` et `ffprobe` dans le PATH.

```bash
PY=~/.cache/yeux-oreilles/venv/bin/python
S=~/.claude/skills/yeux-oreilles/scripts
```

## 1. Le contrôle complet (à faire sur chaque rendu)
```bash
# projet avec pistes séparées : la voix propre, la musique et les bruitages, le plan des sons
$PY -I $S/controle_qualite.py rendu.mp4 qc/ --voix voix.wav --reste musique.wav bruitages.wav --plan plan.json --style youtube
# vidéo sans pistes séparées : la voix est séparée par UVR (environ 12 s de calcul par seconde)
$PY -I $S/controle_qualite.py video.mp4 qc/ --fenetre 0 90 --style reseaux
# vertical pour TikTok : --tiktok ; aller plus vite : --seulement oeil|oreille, --sans-whisper ; autre langue : --langue en
```

Coût : environ 4 minutes de calcul et 2 Go de mémoire par minute de vidéo. **Un seul contrôle à la fois** : plusieurs en parallèle saturent la mémoire.

Sorties dans `qc/` :
- `rapport.md` à lire : les lignes en **gras** sont les alertes ;
- `alertes.jpg` : l'image de chaque alerte, légendée, **à regarder** avec l'outil de lecture d'image ;
- `coupes_*.jpg` : l'image avant et l'image après chaque coupe ;
- `rapport.json` : tout le détail, dont la liste des mots lus à l'écran.

Styles (seuils de l'oreille, en LU par rapport à la voix) :

| Style | Tapis musical plus haut que | Son plus fort que |
|---|---|---|
| `youtube` | −15 | −3 |
| `reseaux` (défaut) | −12 | −3 |
| `pub` | −10 | +1 (drops sur la voix permis) |

Le détail de chaque mesure, l'étalonnage et les faux positifs déjà corrigés sont dans `references/controle-qualite.md`. À lire avant de modifier un seuil.

## 2. Routine avant de montrer une vidéo
1. Rendu terminé : lancer le contrôle avec les pistes du projet et le bon style.
2. Lire `rapport.md`, puis regarder `alertes.jpg` et `coupes_*.jpg`.
3. Pour chaque alerte en gras : la corriger, ou écrire pourquoi elle est voulue.
4. Relire soi-même la liste des textes lus dans `rapport.json` : l'outil ne voit pas les accords ni les homophones.
5. Dans le message de livraison, écrire « son mesuré, pas écouté » et lister les alertes laissées volontairement.

## 3. Les yeux, outil par outil
- `planche.py <video> <sortie.jpg> <t0> <t1> <pas>` : planche-contact horodatée. Pour voir une séquence entière d'un coup d'œil, ou des instants précis (`<t1,t2,...> 0 0`). Option de recadrage pour lire un détail.
- `mesurer_images.py <video> <mesures.csv>` : image par image, la différence, la distance d'histogramme et le mouvement global (zoom, translation, rotation).
- `decouper_plans.py <mesures.csv>` : les coupes, la vraie cadence (images dupliquées) et, plan par plan, le zoom cumulé et la dérive de la caméra. Sert à mesurer le rythme d'une vidéo de référence.

## 4. Les oreilles, outil par outil
- `separer_voix.py <entree.wav 44,1 kHz> <dossier>` : sépare la voix du reste (UVR MDX-Net, sur processeur).
- `transcrire.py <audio> <mots.json> [langue]` : les mots dits, avec leur début et leur fin (faster-whisper).
- `spectro.py <audio.wav> <mots.json> <t0> <t1> <sortie.png> [px_par_s] [brut|evt]` : spectrogramme annoté avec les mots et l'enveloppe ; `evt` ne garde que ce qui sort du fond (les bruitages).
- `niveaux.py <voix.wav> [<reste.wav>]` : niveau de la voix, du tapis sous la voix et des bruitages, en dB par rapport à la voix.
- `evenements_son.py <reste.wav> [seuil_db]` : la liste des bruitages (début, pic, durée, bande dominante grave / médium / aigu).
- `identifier_musique.py` (optionnel, `installer.sh --shazam`) : reconnaît les musiques d'une vidéo publique de référence, tranche par tranche. N'envoyer jamais l'audio privé d'un client.

## 5. Ce que les mesures ne remplacent pas
- Le goût : le choix d'une musique, l'émotion d'un plan, une illustration générique ou non.
- Les accords et les homophones à l'écran (« actuel » et « actuelle » existent tous les deux).
- Un son masqué par le mot sur lequel il tombe, ou perdu sur un haut-parleur de téléphone : le vérifier à part (passe-haut à 250 Hz, mono) quand la vidéo sera regardée sur téléphone.
- Une image sautée de plusieurs images : elle est comptée comme une coupe sèche.
