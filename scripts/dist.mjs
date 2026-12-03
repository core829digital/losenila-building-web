/**
 * Prépare le dossier de déploiement `dist/` (uniquement les fichiers publics).
 * Le bundle JS est déjà compilé dans assets/js → aucune dépendance npm requise.
 * Utilisé par Vercel (voir vercel.json) ; fonctionne avec n'importe quel hébergeur statique.
 */
import { cp, rm, mkdir } from 'node:fs/promises';

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
await cp('index.html', 'dist/index.html');
await cp('assets', 'dist/assets', { recursive: true });
console.log('✓ dist/ prêt (index.html + assets/)');
