const NOME_DA_CLINICA = 'Clínica Vida+';   // nunca muda: const
let pacientesNaFila = 3;                   // muda ao longo do dia: let
pacientesNaFila = pacientesNaFila + 1;     // agora vale 4

const especialidades = ['Cardiologia', 'Pediatria'];
especialidades.push('Ortopedia');          // permitido: o array continua o mesmo
// especialidades = [];                    // erro: isto seria reatribuir a const
typeof 'Ana Souza'     // 'string'      typeof 42          // 'number'
typeof true            // 'boolean'     typeof undefined   // 'undefined'

const idade = campoIdade.value;   // '18', com aspas: veio de um input

idade == 18           // true  ... o == converte o tipo antes de comparar
idade === 18          // false ... o === compara valor E tipo
Number(idade) === 18  // true  ... você converte, de propósito, e sabe disso
const hora = 8;

if (hora < 7 || hora >= 19) {
  console.log('Fora do expediente da Clínica Vida+');
} else {
  console.log('Dentro do expediente');
}

const especialidades = ['Cardiologia', 'Pediatria', 'Ortopedia'];

for (const nome of especialidades) {   // percorre os VALORES do array
  console.log(nome);
}
function calcularIdade(dataNascimento) {
  const hoje = new Date();
  return hoje.getFullYear() - dataNascimento.getFullYear();
}

const dentroDoExpediente = (hora) => hora >= 7 && hora < 19;

console.log(calcularIdade(new Date(1990, 4, 12)));   // 36
console.log(dentroDoExpediente(8));                  // true

const medicos = [
  { nome: 'Dra. Helena Prado', crm: '34211', especialidade: 'Cardiologia' },
  { nome: 'Dr. Caio Nunes',    crm: '41880', especialidade: 'Pediatria'   },
  { nome: 'Dra. Marta Lisboa', crm: '55307', especialidade: 'Cardiologia' },
];

medicos.push({ nome: 'Dr. Ivo Reis', crm: '60912', especialidade: 'Ortopedia' });

medicos.filter((m) => m.especialidade === 'Cardiologia');  // um array com 2
medicos.map((m) => m.nome);                                // um array de nomes
medicos.find((m) => m.crm === '41880');                    // 1 objeto ou undefined
const paciente = 'Ana Souza';
const especialidade = 'Cardiologia';

console.log(`Consulta de ${paciente} em ${especialidade}`);
console.table(medicos);            // lista de objetos em formato de tabela
console.error('CPF inválido');  

function medicosDe(lista, especialidade) {
  return /* o seu filtro aqui */;
}
console.log(medicosDe(medicos, 'Cardiologia').length);   // esperado: 2S