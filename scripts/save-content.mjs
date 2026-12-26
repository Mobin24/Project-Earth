// Copies the current website content from the database into src/data/content.json.
// The site shows that copy when the database cannot be reached.
// Run now and then, before publishing:  npm run save-content
import { writeFileSync } from 'node:fs';
import { SUPABASE_KEY, SUPABASE_URL } from '../src/lib/config.js';

const response = await fetch(`${SUPABASE_URL}/rest/v1/rpc/site_content?apikey=${SUPABASE_KEY}`);
if (!response.ok) throw new Error(`The database answered ${response.status}`);
const content = await response.json();
if (!content.events?.length || !content.pages?.home) throw new Error('The content looks incomplete, so nothing was saved');
writeFileSync(new URL('../src/data/content.json', import.meta.url), `${JSON.stringify(content, null, 2)}\n`);
console.log(`Saved ${content.events.length} events, ${content.team.length} team members and the rest`);
