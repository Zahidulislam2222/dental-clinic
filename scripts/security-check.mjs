import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
const files=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(Boolean);
const forbidden=/(^|\/)(CREDENTIALS\.md|PROJECT-DOSSIER\.md|memory\/|\.env(?:$|\.(?!example$))|[^/]*\.(pem|key)$)/;
const violations=files.filter(p=>forbidden.test(p));
// Names and places outside the project that must not be printed here. The list itself is private and not in the repository.
const privateList='memory/private-words.json';
const privateWords=fs.existsSync(privateList)?JSON.parse(fs.readFileSync(privateList,'utf8')).map(word=>word.toLowerCase()):[];
for(const file of files.filter(p=>/\.(?:js|jsx|ts|mjs|json|ya?ml|md|html|sql|txt)$/.test(p) && !p.includes('package-lock') && fs.existsSync(p))) {
  const text=fs.readFileSync(file,'utf8');
  if (/-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:sk_live_|ghp_)[A-Za-z0-9]{20,}/.test(text)) violations.push(file);
  if (privateWords.some(word=>text.toLowerCase().includes(word))) violations.push(`${file} (private word)`);
}
if(violations.length) { console.error('Sensitive file/pattern findings:',[...new Set(violations)]);process.exitCode=1; }
else console.log(`Tracked-file private-material regression check passed${privateWords.length?'':' (without the private word list, which is not on this machine)'}. Also run gitleaks against staged changes and history.`);
