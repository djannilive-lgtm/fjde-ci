# Site web FJDE-CI : accès, sauvegarde et restauration

Sauvegarde faite le 4 décembre 2026 par Génération Hybride.

## 1. Les liens et accès

| Élément | Adresse |
|---|---|
| Site en ligne | https://fjdeci.org (adresse de secours : https://djannilive-lgtm.github.io/fjde-ci/) |
| Nom de domaine | fjdeci.org, acheté chez OVHcloud (compte de Yannick Doho), protection contre le transfert activée |
| Réglage DNS (OVH > Zone DNS) | 4 entrées A pour @ : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 ; une entrée CNAME : www → djannilive-lgtm.github.io. |
| Domaine côté GitHub | Settings > Pages > Custom domain = fjdeci.org (fichier `CNAME` à la racine du dépôt, à garder) |
| Dépôt GitHub (code) | https://github.com/djannilive-lgtm/fjde-ci |
| Compte GitHub propriétaire | djannilive-lgtm |
| Branche publiée | main, dossier racine « / (root) » (Settings > Pages) |
| Aperçu du site sur Claude | https://claude.ai/artifact/6uqVKLsa9qK4SRqZqnWzg8 |
| Cahier des charges (doc Claude) | https://claude.ai/artifact/8KhEx9XZ9knChihxSiWHXW |
| Proposition de partenariat (doc Claude) | https://claude.ai/artifact/RUihStqnPZSud6v2X86hjE |

**Mots de passe :** ils ne figurent volontairement pas dans ce fichier. Ce fichier circule entre plusieurs personnes et ne doit jamais contenir de mot de passe. Garde le mot de passe GitHub et les codes de récupération de la double authentification (2FA) dans un gestionnaire de mots de passe ou sur papier, en lieu sûr.

## 2. Contenu de la sauvegarde

- **01_Site_pret_a_publier.zip** : le site complet, prêt à remettre en ligne n'importe où (`index.html`, dossier `img/`, `.nojekyll`).
- **02_Code_source_complet.zip** : tout le code de travail.
  - `site_publie/` : la version en ligne.
  - `sources/` : les morceaux de code séparés (pages, styles) et les images d'origine.
  - `fjde-ci_historique.bundle` : le dépôt Git complet avec son historique.
- **03_Documents/** : le cahier des charges (Word), la proposition de partenariat v2 (Word) et la vidéo promo, encore sans voix off.

## 3. Si le compte GitHub est bloqué : remettre le site en ligne

### Option A : un autre compte GitHub (gratuit)
1. Connecte-toi au nouveau compte et crée un dépôt **public** nommé `fjde-ci`.
2. Dans le dépôt, clique sur **Add file > Upload files**.
3. Décompresse `01_Site_pret_a_publier.zip`, puis glisse tout son contenu : `index.html`, les dossiers `img` et `video`, `.nojekyll` et `CNAME`.
4. Clique sur **Commit changes**.
5. Va dans **Settings > Pages**, puis choisis Source « Deploy from a branch », branche `main` et dossier `/ (root)`. Clique sur **Save**.
6. Une à deux minutes plus tard, le site est en ligne sur `https://NOUVEAU-COMPTE.github.io/fjde-ci/`.

### Option B : Netlify, en 2 minutes et sans Git
1. Ouvre https://app.netlify.com/drop et crée un compte gratuit.
2. Décompresse `01_Site_pret_a_publier.zip` et glisse le **dossier** sur la page.
3. Le site est en ligne aussitôt. Un nom de domaine peut ensuite être relié dans les réglages.

### Option C : un hébergeur classique (cPanel, LWS, o2switch…)
Envoie le contenu de `01_Site_pret_a_publier.zip` dans le dossier `public_html` (ou `www`).

### Récupérer l'historique Git complet
Avec Git installé, lance :
```
git clone fjde-ci_historique.bundle fjde-ci
cd fjde-ci
git remote set-url origin https://github.com/NOUVEAU-COMPTE/fjde-ci.git
git push -u origin main
```

## 4. Comment le site est construit

- Le site tient en un seul fichier, `index.html` : le texte, les styles et le JavaScript y sont tous. Les photos sont dans `img/`.
- Il n'a pas de base de données ni de serveur, et rien n'est à installer.
- Les pages se changent sans rechargement. Voici les adresses :

| Page | Adresse |
|---|---|
| Accueil | `#accueil` |
| Qui sommes-nous | `#federation` |
| Gouvernance | `#gouvernance` |
| Partenaires | `#partenaires` |
| Impulsion 2027 | `#impulsion` |
| Nos activités | `#activites` (galerie : `#galerie`) |
| Annuaire | `#annuaire` |
| Actualités | `#actualites` |
| Contact | `#contact` |
| Adhérer | `#adhesion` |

- Pour modifier un texte, ouvre `index.html` dans un éditeur (VS Code, Notepad++…), cherche la phrase avec Ctrl+F, change-la et enregistre.

## 5. Ce qui reste à compléter avant le lancement officiel

- Les coordonnées : adresse, téléphone/WhatsApp et e-mail. Elles sont marquées « à préciser » sur le site.
- Les vraies fiches de l'annuaire. Celles en place sont des fiches d'exemple.
- Les formulaires d'adhésion et de contact. Ce sont des démonstrations à relier à un service d'envoi (Formspree, Web3Forms ou un e-mail).
- Le nom de domaine fjdeci.org est relié. Il est au nom de Yannick Doho chez OVH : à transférer au nom de la FJDE-CI si la fédération le souhaite.
- Si le site est réinstallé ailleurs (option B ou C), refaire pointer les entrées DNS d'OVH vers le nouvel hébergeur.

## 6. Recommandations pour ne rien perdre

1. Activer la double authentification (2FA) sur le compte GitHub et ranger les codes de récupération en lieu sûr.
2. Ajouter un second compte comme collaborateur du dépôt, par exemple le compte GitHub de Génération Hybride (Settings > Collaborators).
3. Garder cette sauvegarde à trois endroits : l'ordinateur, un disque externe et un cloud (Google Drive ou OneDrive).
4. Refaire une sauvegarde après chaque grosse modification du site.
