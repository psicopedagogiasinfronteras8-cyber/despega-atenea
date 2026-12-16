import {readFile,writeFile} from 'node:fs/promises';

const file = name => new URL(name,import.meta.url);
const [definition, rules, current] = await Promise.all(
  ['tema-despega.json','tema-despega.css','docs/styles.css'].map(name => readFile(file(name),'utf8'))
);
const {tokens} = JSON.parse(definition.replace(/^\uFEFF/,''));
const safeToken=/^(?:#[0-9A-Fa-f]{6}(?:[0-9A-Fa-f]{2})?|\d+px|0 \d+px \d+px #[0-9A-Fa-f]{8})$/;
const declarations = Object.entries(tokens).map(([name,value]) => {
  if(!/^[a-z][a-zA-Z]*$/.test(name) || typeof value !== 'string' || !safeToken.test(value)) {
    throw new Error('Token de tema inválido: '+name);
  }
  return '  --despega-'+name+': '+value+';';
});
const marker='/* Tema Despega generado */';
const css=current.split(marker)[0].trimEnd()+'\n\n'+marker+'\n:root {\n  --stage-shadow: 0 13px 32px #24215110,0 2px 7px #30284c0a;\n  --raised-border: #dddaf0;\n  --muted-purple: #544985;\n'+declarations.join('\n')+'\n}\n\n'+rules.replace(/^\uFEFF/,'').trim()+'\n';
await writeFile(file('docs/styles.css'),css);

