# Mathal — مَثَل

Application de bureau pour apprendre l'arabe (vocabulaire, grammaire, conjugaison) avec un proverbe par jour.

## Organisation du dossier
| Dossier | Contenu |
|---|---|
| `docs/CADRAGE.md` | Compréhension du besoin, avis expert / chef de projet / développeur / UX, planning |
| `docs/PROGRAMME.md` | Programme pédagogique de l'année et détail du module 1 |
| `docs/DESIGN.md` | Direction visuelle et références |
| `app/` | Code de l'application (Electron + React + TypeScript) |
| `app/src/content/` | **Le contenu pédagogique** (leçons, règles) — séparé du code |

## Lancer l'application
Prérequis : Node.js. Dans le dossier `app` :

```powershell
npm install
```

```powershell
npm run desktop
```

## Vérifier le contenu
Contrôle automatique des leçons (références, réponses, article + tanwīn…) :

```powershell
npm run check
```

## Installer l'application
Lancer `app/release/Installer-Mathal-0.1.0.exe` (installation en un clic, sans droits administrateur).
L'application s'ouvrira ensuite à chaque démarrage de Windows (désactivable dans Réglages → Rappel quotidien).

Pour reconstruire l'installateur : `npm --prefix app run dist`.

## Documents
- `docs/CADRAGE.md` — avis, risques, planning
- `docs/PROGRAMME.md` — programme de l'année et détail du module 1
- `docs/DESIGN.md` — direction visuelle
- `docs/PLAN-MOIS-1.md` — le mois d'essai et le retour attendu
- `docs/NOMS.md` — propositions de nom
