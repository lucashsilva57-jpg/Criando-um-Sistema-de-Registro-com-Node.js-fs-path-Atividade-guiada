const fs = require('fs');
const path = require('path');

const caminhoArquivo = path.join(__dirname, 'atendimentos.txt');

fs.appendFileSync(caminhoArquivo, 'Cliente: Felipe | Serviço: Driver\n');
fs.appendFileSync(caminhoArquivo, 'Cliente: Gabriela | Serviço: Backup\n');
fs.appendFileSync(caminhoArquivo, 'Cliente: Hugo | Serviço: Rede\n');

const conteudo = fs.readFileSync(caminhoArquivo, 'utf-8');

console.log(conteudo);