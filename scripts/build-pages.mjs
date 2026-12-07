import {readFile,mkdir,writeFile} from 'node:fs/promises';
const html=await readFile('web/index.html','utf8');
await mkdir('public',{recursive:true});await writeFile('public/index.html',html);await writeFile('public/.nojekyll','');
