# Déclic

Plateforme web mobile-first pour apprendre le numérique pas à pas, avec pratique intégrée.
V1 : parcours « Créer une vidéo avec l'IA » (script, scènes, images, Veo, CapCut).

## Lancer en local
```bash
npm install
npm run dev        # http://localhost:3000
npm test           # tests unitaires (logique de progression, règles, gamification)
npm run typecheck
```
Sans variables d'environnement, l'appli tourne en **mode invité** : la progression est sauvegardée dans le navigateur.

## Activer les comptes (Supabase)
La connexion se fait par **code à 6 chiffres** reçu par e-mail (pas de lien : un lien ne marche que dans le navigateur d'où il a été demandé, ce qui échoue quand le mail s'ouvre dans l'appli Gmail d'un téléphone).
1. Crée un projet sur supabase.com, puis colle `supabase/migrations/0001_init.sql` dans *SQL Editor*.
2. Copie `.env.example` en `.env.local` et renseigne l'URL, la clé anon et la clé service_role.
3. **Obligatoire** : Supabase > *Authentication > Email Templates*. Modifie les modèles **« Magic Link »** (utilisateurs existants) **et « Confirm signup »** (première inscription) pour qu'ils contiennent le code, par exemple :
   `<p>Ton code Déclic : <b>{{ .Token }}</b></p>`
   Sans cela, l'e-mail ne contient qu'un lien et la saisie du code ne fonctionne pas.
4. Dans *Authentication > Providers > Email*, vérifie la durée de validité et la longueur du code (6 par défaut).
5. Si des utilisateurs existaient avant la migration, rattrape leur profil : `insert into public.profiles (id) select id from auth.users on conflict do nothing;`
6. Avant ouverture au public : brancher un vrai SMTP (Resend, Brevo…), car l'envoi intégré de Supabase est très limité ; rédiger mentions légales et politique de confidentialité.

**Règles de synchronisation** : la progression est toujours enregistrée sur l'appareil, puis envoyée au compte. Si l'envoi échoue, un avertissement « Sauvegarde en attente » s'affiche et l'appli réessaie toute seule. À la connexion : la progression d'invité est fusionnée dans un compte vide ; si le compte a déjà une progression, on demande ; les données d'une autre personne présentes sur l'appareil ne sont jamais mélangées. À la déconnexion, les données du compte sont retirées de l'appareil.

Sans Supabase, il n'y a **pas de compte** : seulement un profil (prénom) rangé sur l'appareil, sans mot de passe.

## Ajouter du contenu (V2, V3…)
Le contenu est de la donnée, dans `content/` :
- **Nouvelle leçon** : un fichier dans `content/tracks/<parcours>/`, ajouté à la liste `lessons` de `track.ts`.
- **Nouveau parcours** : un dossier avec `track.ts`, enregistré dans `content/tracks/index.ts` (les parcours `soon` s'affichent « Bientôt »).
- **Types d'étapes** : `read`, `quiz`, `prompt` (constructeur), `paste` (collage + vérifications déclaratives), `checklist`. Types dans `src/lib/types.ts`.
- **Outils externes et prix** : `content/tools.json`. Renseigne `verifiedAt` après vérification : sinon l'appli affiche « à vérifier ».
- **Nom, ton, âge minimal** : `src/config.ts`. **Design et couleurs** (thème sombre/clair du prototype) : variables `:root` dans `src/app/globals.css`. Images et vidéos : `public/media/`.
- **Premium** : `access: "premium"` sur une leçon ; `profiles.plan` en base. Le paiement (Stripe) reste à brancher.

## Limites connues
- Pas de génération IA intégrée en V1 (constructeur de prompt + liens vers les outils). Une route serveur avec quota est la suite logique.
- Pas d'images ni de vidéos d'exemple dans les leçons : le composant `read` accepte `media`.
- Les offres Veo/CapCut/ChatGPT sont marquées « à vérifier ».
- Non testé contre un vrai projet Supabase (aucun accès à tes comptes) : seul le mode invité a été testé en navigateur.

## Illustrations des leçons « prérequis »
Chaque étape d'inscription affiche une **maquette d'écran stylisée** (`shot` dans le contenu, composant `StepShot`) : page d'accueil, choix de connexion, code reçu, etc., avec l'élément à cliquer mis en évidence. Ce ne sont pas de vraies captures (les interfaces changent souvent). Pour utiliser une vraie capture : déposer l'image dans `public/guides/` et ajouter `image: "/guides/mon-ecran.png"` dans le `shot` de l'étape.
