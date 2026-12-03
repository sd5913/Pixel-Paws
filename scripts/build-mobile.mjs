import { buildSite } from './build.mjs';

await buildSite({ outputDir: 'mobile-www', indexPage: 'game' });
