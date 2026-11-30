export const EMPRESA = 'Logicompany';
export const GERENTE = 'Sérgio W';

const t = (tipo) => (texto) => ({ texto, tipo });
const VAR = t('var');
const VAL = t('valor');
const OP = t('op');
const CTRL = t('ctrl');
const FUN = t('func');
const PON = t('pont');

const SERVICOS_DIA_1 = [
  {
    id: 'cadastro',
    titulo: 'Cadastro do estagiário',
    resumo: `A Malu, do RH da ${EMPRESA}, precisa registrar o seu cargo no sistema.`,
    cliente: { empresa: EMPRESA, setor: 'Recursos Humanos', contato: 'Malu', cargo: 'RH', cor: '#ff9f43' },
    email: {
      assunto: `Seu cadastro no sistema da ${EMPRESA}`,
      hora: 'Seg, 08:12',
      notaGerente: 'Olá! Agora você faz parte do time de desenvolvimento. Para iniciar, você prestará serviços simples de programação para empresas parceiras: cada cliente manda um pedido, você escreve o código e a gente entrega. Antes dos clientes, a Malu, do RH, tem um primeiro serviço para você. Mãos à obra',
      paragrafos: [
        `Oi! Aqui é a Malu, do RH da ${EMPRESA}. Seja muito bem-vindo(a) ao time!`,
        'Antes de você começar a atender os clientes, preciso cadastrar o seu cargo no nosso sistema e conferir se deu tudo certo na tela. Pode me ajudar com isso? É rapidinho e é um ótimo jeito de dar os primeiros passos em programação.'
      ],
      pedidos: [
        'Guardar o seu cargo numa variável',
        'Mostrar o cargo na tela'
      ],
      assinatura: `Malu · RH · ${EMPRESA}`
    },
    arquivo: 'cadastro.py',
    saida: 'Estagiário',
    agradecimento: 'Cadastro feito! Seu crachá já está sendo impresso. Boa sorte nos serviços!',
    aprendizado: 'Uma variável guarda um valor (cargo = "Estagiário") e o print() mostra esse valor na tela.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('cargo'), OP('='), VAL('"Estagiário"')],
        distratores: [OP('=='), VAL('"Gerente"')],
        dica: 'Guarde o seu cargo numa variável: uma peça azul (o nome da variável), o sinal de = e uma peça amarela com o cargo entre aspas.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('cargo'), PON(')')],
        distratores: [FUN('input('), VAL('"cargo"')],
        dica: 'Mostre o cargo na tela: abra o print(, coloque a variável cargo (a peça azul, sem aspas) e feche com ).'
      }
    ]
  },

  {
    id: 'totem',
    titulo: 'Boas-vindas no totem',
    resumo: 'O totem de pedidos do Café Aurora está sem mensagem de boas-vindas.',
    cliente: { empresa: 'Café Aurora', setor: 'Cafeteria', contato: 'Bia', cargo: 'Proprietária', cor: '#f783ac' },
    email: {
      assunto: 'Pedido: mensagem de boas-vindas no totem',
      hora: 'Seg, 09:30',
      notaGerente: 'Primeiro cliente de verdade! O pedido é simples: guardar duas informações e juntar tudo numa mensagem.',
      paragrafos: [
        'Oi! Aqui é a Bia, do Café Aurora. Abrimos nossa segunda unidade esta semana e o totem de pedidos ainda está mudo.',
        'A ideia é que, quando o cliente chegar, a tela mostre uma mensagem de boas-vindas com o nome da loja.'
      ],
      pedidos: [
        'Guardar o nome da loja numa variável',
        'Guardar a saudação em outra variável',
        'Mostrar a saudação junto com o nome da loja na tela'
      ],
      assinatura: 'Bia · Café Aurora'
    },
    arquivo: 'totem.py',
    saida: 'Bem-vindo ao Café Aurora',
    agradecimento: 'Ficou lindo! O totem já está recebendo os clientes. Obrigada!',
    aprendizado: 'Variáveis guardam informações (nome = valor) e print() mostra algo na tela. O + junta textos.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('loja'), OP('='), VAL('"Café Aurora"')],
        distratores: [OP('=='), VAL('"Padaria Sol"')],
        dica: 'Guarde o nome da loja numa variável: uma peça azul (o nome da variável), o sinal de = e uma peça amarela com o nome entre aspas.'
      },
      {
        indent: 0,
        blocos: [VAR('saudacao'), OP('='), VAL('"Bem-vindo ao "')],
        distratores: [VAL('"Tchau, "'), OP('+')],
        dica: 'Faça o mesmo com a saudação: variável, =, e a frase entre aspas (repare que ela termina com um espaço, para não colar no nome da loja).'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('saudacao'), OP('+'), VAR('loja'), PON(')')],
        distratores: [FUN('input('), VAL('" e "')],
        dica: 'Mostre a mensagem completa: abra o print(, junte as duas variáveis com + (a saudação vem primeiro) e feche com ).'
      }
    ]
  },

  {
    id: 'ponto',
    titulo: 'Ponto dos motoristas',
    resumo: 'A Veloz Logística quer um aviso para quem chega no horário ao galpão.',
    cliente: { empresa: 'Veloz Logística', setor: 'Logística', contato: 'Caio', cargo: 'Coordenador de frota', cor: '#4cc9f0' },
    email: {
      assunto: 'Pedido: aviso de chegada no ponto eletrônico',
      hora: 'Seg, 10:40',
      notaGerente: 'Cliente novo, do ramo de logística. O pedido é simples: é só comparar a hora de chegada com o limite.',
      paragrafos: [
        'Fala! Aqui é o Caio, da Veloz Logística.',
        'Nossos caminhões saem do galpão às 9h30, e quem chega depois das 9h atrasa o carregamento. Precisamos que o ponto eletrônico dos motoristas avise quando alguém chegar dentro do horário.'
      ],
      pedidos: [
        'Guardar a hora de chegada em uma variável',
        'Verificar se a hora é menor ou igual a 9',
        'Se for, mostrar "Chegou no horário"'
      ],
      assinatura: 'Caio · Veloz Logística'
    },
    arquivo: 'ponto.py',
    saida: 'Chegou no horário',
    agradecimento: 'Perfeito! Agora o carregamento sai no horário. Valeu!',
    aprendizado: 'O if executa o bloco recuado só quando a condição é verdadeira. <= significa "menor ou igual".',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('hora'), OP('='), VAL('9')],
        distratores: [OP('=='), VAL('18')],
        dica: 'Guarde a hora de chegada do motorista numa variável: variável, = e o número 9.'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('hora'), OP('<='), VAL('9'), PON(':')],
        distratores: [OP('>='), CTRL('while')],
        dica: 'Pergunte se a hora é menor ou igual ao limite: if (roxa), a variável, o operador <=, o número 9 e os dois-pontos no final.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Chegou no horário"'), PON(')')],
        distratores: [VAL('"Chegou atrasado"')],
        dica: 'Esta linha só roda se o if for verdadeiro, por isso fica recuada. Use print( com a frase certa entre aspas e feche o parêntese.'
      }
    ]
  },

  {
    id: 'estoque',
    titulo: 'Estoque da mercearia',
    resumo: 'A Mercearia Estrela quer saber, no fim do dia, se vende ou se repõe.',
    cliente: { empresa: 'Mercearia Estrela', setor: 'Comércio de bairro', contato: 'Dona Lúcia', cargo: 'Proprietária', cor: '#6ee7a0' },
    email: {
      assunto: 'Pedido: aviso de estoque',
      hora: 'Ter, 09:05',
      notaGerente: 'A Dona Lúcia é cliente antiga e gosta de tudo bem explicadinho. Desta vez o código precisa escolher entre dois caminhos.',
      paragrafos: [
        'Bom dia, meu bem! Aqui é a Lúcia, da Mercearia Estrela.',
        'No fim do dia eu nunca sei se ainda tem produto na prateleira ou se preciso repor. Queria que o sistema olhasse o estoque e me dissesse o que fazer: vender, se tiver, ou repor, se acabou.'
      ],
      pedidos: [
        'Guardar a quantidade em estoque (hoje está zerado)',
        'Se o estoque for maior que zero, mandar vender',
        'Senão, mandar repor'
      ],
      assinatura: 'Lúcia · Mercearia Estrela'
    },
    arquivo: 'estoque.py',
    saida: 'Repor estoque',
    agradecimento: 'Que maravilha, meu bem! Agora sei na hora quando repor. Obrigada!',
    aprendizado: 'O else define o que fazer quando o if é falso: o programa escolhe entre dois caminhos.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('estoque'), OP('='), VAL('0')],
        distratores: [OP('=='), VAL('50')],
        dica: 'Guarde a quantidade em estoque numa variável. Hoje o estoque está zerado.'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('estoque'), OP('>'), VAL('0'), PON(':')],
        distratores: [OP('<'), CTRL('for')],
        dica: 'Pergunte se o estoque é maior que zero: if, a variável, o operador >, o número 0 e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Vender produto"'), PON(')')],
        distratores: [VAL('"Repor estoque"')],
        dica: 'Este é o caminho do "sim" (tem produto), por isso fica recuado: mostre a frase de vender.'
      },
      {
        indent: 0,
        blocos: [CTRL('else'), PON(':')],
        distratores: [CTRL('elif'), CTRL('if')],
        dica: 'E se a condição for falsa? Use else seguido de dois-pontos. Ele fica alinhado com o if (sem recuo).'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Repor estoque"'), PON(')')],
        distratores: [VAL('"Vender produto"')],
        dica: 'Este é o caminho do "não" (acabou o produto): mostre a frase de repor.'
      }
    ]
  },

  {
    id: 'orcamento',
    titulo: 'Controle de orçamento',
    resumo: 'A Saldo Certo quer um alerta quando as compras de um cliente passam do orçamento.',
    cliente: { empresa: 'Saldo Certo Contabilidade', setor: 'Contabilidade', contato: 'Victoria', cargo: 'Contadora', cor: '#b388ff' },
    email: {
      assunto: 'Pedido: alerta de orçamento estourado',
      hora: 'Ter, 14:30',
      notaGerente: 'Contabilidade! Aqui o código faz uma conta de multiplicação e compara o resultado com um limite.',
      paragrafos: [
        'Olá! Aqui é a Victoria, do escritório Saldo Certo Contabilidade.',
        'Um dos nossos clientes tem um orçamento de 2000 por mês para material de escritório. Todo mês eu confiro na mão se ele passou do limite, e isso toma um tempão.',
        'Neste mês ele comprou 5 itens de 450 cada. Preciso que o sistema calcule o gasto total e me avise se o orçamento estourou.'
      ],
      pedidos: [
        'Guardar o preço de cada item e a quantidade comprada',
        'Calcular o gasto total (preço × quantidade)',
        'Se o gasto passar de 2000, mostrar "Orçamento estourado"'
      ],
      assinatura: 'Victoria · Saldo Certo Contabilidade'
    },
    arquivo: 'orcamento.py',
    saida: 'Orçamento estourado',
    agradecimento: 'Perfeito! Agora recebo o alerta na hora, sem conferir nada na mão. Obrigada!',
    aprendizado: 'O operador * multiplica valores (preço * quantidade). O resultado vai para uma variável e o if compara esse total com um limite.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('preco'), OP('='), VAL('450')],
        distratores: [OP('=='), VAL('45')],
        dica: 'Guarde o preço de cada item numa variável: variável, = e o número 450.'
      },
      {
        indent: 0,
        blocos: [VAR('quantidade'), OP('='), VAL('5')],
        distratores: [VAL('50'), OP('+')],
        dica: 'Guarde a quantidade de itens comprados em outra variável.'
      },
      {
        indent: 0,
        blocos: [VAR('gasto'), OP('='), VAR('preco'), OP('*'), VAR('quantidade')],
        distratores: [OP('+'), VAL('0')],
        dica: 'O gasto total é preço vezes quantidade. Use o operador de multiplicação (*).'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('gasto'), OP('>'), VAL('2000'), PON(':')],
        distratores: [OP('<'), VAL('200')],
        dica: 'Pergunte se o gasto passou do orçamento: if, a variável gasto, o operador >, o limite 2000 e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Orçamento estourado"'), PON(')')],
        distratores: [VAL('"Dentro do orçamento"')],
        dica: 'Só roda se o gasto passou do limite (por isso fica recuado): mostre o alerta.'
      }
    ]
  },

  {
    id: 'acesso',
    titulo: 'Porta do servidor',
    resumo: 'A Nuvem Segura só quer liberar a sala de servidores para quem pode.',
    cliente: { empresa: 'Nuvem Segura', setor: 'Hospedagem de sites', contato: 'Rui', cargo: 'Analista de TI', cor: '#ff6b6b' },
    email: {
      assunto: 'Pedido: controle de acesso à sala de servidores',
      hora: 'Qua, 11:20',
      notaGerente: 'Segurança! Aqui há duas condições ao mesmo tempo. Atenção ao and.',
      paragrafos: [
        'E aí! Aqui é o Rui, da Nuvem Segura, empresa de hospedagem de sites.',
        'Na nossa sala de servidores só pode entrar quem tem nível de acesso 2 ou mais e o crachá ativo. Se uma das duas coisas falhar, a porta não abre.'
      ],
      pedidos: [
        'Guardar o nível de acesso (3) e o estado do crachá (ativo)',
        'Verificar as duas condições juntas',
        'Se as duas forem verdadeiras, mostrar "Acesso liberado"'
      ],
      assinatura: 'Rui · Nuvem Segura'
    },
    arquivo: 'acesso.py',
    saida: 'Acesso liberado',
    agradecimento: 'Porta protegida! A sala de servidores está bem mais segura. Obrigado!',
    aprendizado: 'O and exige que as DUAS condições sejam verdadeiras ao mesmo tempo. Operadores lógicos combinam condições.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('nivel'), OP('='), VAL('3')],
        distratores: [OP('=='), VAL('1')],
        dica: 'Guarde o nível de acesso da pessoa: variável, = e o número 3.'
      },
      {
        indent: 0,
        blocos: [VAR('ativo'), OP('='), VAL('True')],
        distratores: [VAL('False'), OP('==')],
        dica: 'Guarde se o crachá está ativo. True significa verdadeiro (e False, falso).'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('nivel'), OP('>='), VAL('2'), OP('and'), VAR('ativo'), PON(':')],
        distratores: [OP('or'), OP('<=')],
        dica: 'Duas condições juntas: nível maior ou igual a 2 E crachá ativo. O and liga as duas. Termine com dois-pontos.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Acesso liberado"'), PON(')')],
        distratores: [VAL('"Acesso negado"')],
        dica: 'Só roda se as duas condições forem verdadeiras: a porta abre.'
      }
    ]
  },

  {
    id: 'relatorio',
    titulo: 'Relatório da semana',
    resumo: 'Pedido interno do gerente: somar os atendimentos da equipe em 3 dias.',
    cliente: { empresa: EMPRESA, setor: 'Pedido interno', contato: GERENTE, cargo: 'Gerente', cor: '#ffd166' },
    email: {
      interno: true,
      assunto: 'Pedido interno: relatório da semana',
      hora: 'Sex, 16:45',
      paragrafos: [
        `Estagiário(a), foi uma ótima semana na ${EMPRESA}! Antes de fechar a sexta, preciso do relatório de atendimentos da equipe.`,
        'Fizemos 10 atendimentos por dia durante 3 dias. Em vez de somar na mão, quero que o código repita a soma para cada dia e mostre o total no final.'
      ],
      pedidos: [
        'Começar o total em zero',
        'Repetir 3 vezes (uma por dia): somar 10 ao total',
        'Mostrar o total quando a repetição acabar'
      ],
      assinatura: `${GERENTE} · Gerente da ${EMPRESA}`
    },
    arquivo: 'relatorio.py',
    saida: '30',
    agradecimento: 'Relatório entregue! Parabéns, você concluiu todos os serviços da semana.',
    aprendizado: 'O for repete um bloco várias vezes. Aqui, total acumula +10 a cada volta: 0 → 10 → 20 → 30.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('total'), OP('='), VAL('0')],
        distratores: [OP('=='), VAL('30')],
        dica: 'Comece o total em zero: variável, = e o número 0.'
      },
      {
        indent: 0,
        blocos: [CTRL('for'), VAR('dia'), CTRL('in'), FUN('range('), VAL('3'), PON(')'), PON(':')],
        distratores: [CTRL('while'), VAL('30')],
        dica: 'Repita para cada dia, 3 vezes: for, a variável dia, in, range( com o número 3, o parêntese e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [VAR('total'), OP('='), VAR('total'), OP('+'), VAL('10')],
        distratores: [OP('-'), VAL('3')],
        dica: 'A cada volta, some 10 ao total: total recebe total + 10. Fica recuada, pois faz parte da repetição.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('total'), PON(')')],
        distratores: [VAR('dia'), FUN('input(')],
        dica: 'Fora do for (sem recuo): mostre o total final, depois que a repetição acabar.'
      }
    ]
  }
];

const PEDIDOS_BUG = [
  'Comparar o que aparece na tela com o que deveria aparecer',
  'Encontrar a linha com defeito',
  'Corrigir a linha montando as peças certas'
];

const SERVICOS_DIA_2 = [
  {
    id: 'time-novo',
    titulo: 'Time novo',
    resumo: 'A Malu precisa contar quantas pessoas tem a equipe nova.',
    cliente: { empresa: EMPRESA, setor: 'Recursos Humanos', contato: 'Malu', cargo: 'RH', cor: '#ff9f43' },
    email: {
      assunto: 'Crachás do time novo',
      notaGerente: 'Hoje entram as listas: uma variável pode guardar vários valores de uma vez. E o len() conta quantos itens a lista tem.',
      paragrafos: [
        `Bom dia! Aqui é a Malu, do RH da ${EMPRESA}.`,
        'Três pessoas novas entram no time hoje e preciso saber quantas pessoas a equipe tem para pedir os crachás. Os nomes são Ana, Bia e Caio.',
        'Dá para o sistema contar quantos nomes tem na lista?'
      ],
      pedidos: [
        'Guardar os nomes numa lista',
        'Contar quantos nomes a lista tem',
        'Mostrar o total na tela'
      ],
      assinatura: `Malu · RH · ${EMPRESA}`
    },
    arquivo: 'equipe.py',
    saida: '3',
    agradecimento: 'Perfeito! Já posso pedir os três crachás. Obrigada!',
    aprendizado: 'Uma lista guarda vários valores numa só variável, entre colchetes e separados por vírgula. O len() devolve quantos itens ela tem.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('equipe'), OP('='), PON('['), VAL('"Ana"'), PON(','), VAL('"Bia"'), PON(','), VAL('"Caio"'), PON(']')],
        distratores: [PON('('), VAL('"Davi"')],
        dica: 'Guarde os nomes numa lista: a variável, o =, o colchete aberto, os três nomes separados por vírgula e o colchete fechado.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), FUN('len('), VAR('equipe'), PON(')'), PON(')')],
        distratores: [FUN('input('), VAR('nomes')],
        dica: 'O len() conta os itens da lista. Coloque len( dentro de print( com a variável da lista e feche os dois parênteses.'
      }
    ]
  },

  {
    id: 'faixas',
    titulo: 'Faixas de atraso',
    resumo: 'O Caio quer classificar o atraso dos motoristas em faixas.',
    cliente: { empresa: 'Veloz Logística', setor: 'Logística', contato: 'Caio', cargo: 'Coordenador de frota', cor: '#4cc9f0' },
    email: {
      assunto: 'Pedido: faixas de atraso no ponto',
      notaGerente: 'Agora com mais de duas opções: o elif testa uma nova condição quando a anterior falha.',
      paragrafos: [
        'Fala! Caio aqui, da Veloz Logística.',
        'Só avisar "chegou no horário" não está bastando. Quero faixas: menos de 10 minutos de atraso é pontual, menos de 30 é atraso leve.',
        'Um motorista chegou 20 minutos atrasado. Em qual faixa ele cai?'
      ],
      pedidos: [
        'Guardar os minutos de atraso (20)',
        'Se for menos de 10, mostrar "Pontual"',
        'Senão, se for menos de 30, mostrar "Atraso leve"'
      ],
      assinatura: 'Caio · Veloz Logística'
    },
    arquivo: 'faixas.py',
    saida: 'Atraso leve',
    agradecimento: 'Agora consigo separar os pontuais dos atrasados. Valeu!',
    aprendizado: 'O elif testa uma nova condição quando a anterior foi falsa. Só um dos caminhos roda: o primeiro cuja condição for verdadeira.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('atraso'), OP('='), VAL('20')],
        distratores: [OP('=='), VAL('2')],
        dica: 'Guarde os minutos de atraso do motorista numa variável.'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('atraso'), OP('<'), VAL('10'), PON(':')],
        distratores: [OP('>'), CTRL('while')],
        dica: 'Primeira faixa: if, a variável, o operador <, o número 10 e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Pontual"'), PON(')')],
        distratores: [VAL('"Atraso leve"')],
        dica: 'Só roda se o atraso for menor que 10 (por isso fica recuada).'
      },
      {
        indent: 0,
        blocos: [CTRL('elif'), VAR('atraso'), OP('<'), VAL('30'), PON(':')],
        distratores: [CTRL('else'), OP('<=')],
        dica: 'Segunda faixa: elif significa "senão, se". Tem a mesma estrutura do if, com o número 30, e fica alinhado com ele (sem recuo).'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Atraso leve"'), PON(')')],
        distratores: [VAL('"Atraso grave"')],
        dica: 'Roda quando a primeira condição falhou e esta é verdadeira.'
      }
    ]
  },

  {
    id: 'promocao',
    titulo: 'Promoção do café',
    resumo: 'A Bia quer anunciar café em dobro nas terças e quartas.',
    cliente: { empresa: 'Café Aurora', setor: 'Cafeteria', contato: 'Bia', cargo: 'Proprietária', cor: '#f783ac' },
    email: {
      assunto: 'Pedido: promoção de terça e quarta',
      notaGerente: 'Com o or, basta UMA das condições ser verdadeira. É o contrário do and, que exige as duas.',
      paragrafos: [
        'Oi de novo! Aqui é a Bia, do Café Aurora.',
        'Vamos fazer "café em dobro" nas terças e quartas. Hoje é terça.',
        'Dá para o totem checar se o dia é terça ou quarta e mostrar a promoção?'
      ],
      pedidos: [
        'Guardar o dia da semana',
        'Verificar se o dia é terça ou quarta',
        'Se for, mostrar "Café em dobro"'
      ],
      assinatura: 'Bia · Café Aurora'
    },
    arquivo: 'promocao.py',
    saida: 'Café em dobro',
    agradecimento: 'A promoção já está rodando. Obrigada!',
    aprendizado: 'O or é verdadeiro quando pelo menos uma das condições é verdadeira. Para comparar a mesma variável com dois valores, repita a variável nas duas comparações.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('dia'), OP('='), VAL('"terca"')],
        distratores: [OP('=='), VAL('"sexta"')],
        dica: 'Guarde o dia da semana: variável, = e o texto entre aspas.'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('dia'), OP('=='), VAL('"terca"'), OP('or'), VAR('dia'), OP('=='), VAL('"quarta"'), PON(':')],
        distratores: [OP('and'), OP('=')],
        dica: 'Duas comparações ligadas por or: dia == "terca" or dia == "quarta". Cada comparação usa a variável de novo.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Café em dobro"'), PON(')')],
        distratores: [VAL('"Sem promoção"')],
        dica: 'Mostre a promoção (recuada: só roda se a condição for verdadeira).'
      }
    ]
  },

  {
    id: 'compras',
    titulo: 'Lista de compras',
    resumo: 'A Mercearia Estrela quer saber que itens faltam na despensa.',
    cliente: { empresa: 'Mercearia Estrela', setor: 'Comércio de bairro', contato: 'Dona Lúcia', cargo: 'Proprietária', cor: '#6ee7a0' },
    email: {
      assunto: 'Pedido: o que falta comprar?',
      notaGerente: 'O operador not in verifica se um item NÃO está dentro de uma lista.',
      paragrafos: [
        'Boa tarde, meu bem! Aqui é a Lúcia, da Mercearia Estrela.',
        'Tenho uma lista do que há na despensa: leite e arroz. Queria que o sistema me avisasse quando um item não está nela, como o ovo.',
        'Consegue?'
      ],
      pedidos: [
        'Guardar a lista da despensa',
        'Verificar se "ovo" não está na lista',
        'Se não estiver, mostrar "Comprar ovo"'
      ],
      assinatura: 'Lúcia · Mercearia Estrela'
    },
    arquivo: 'compras.py',
    saida: 'Comprar ovo',
    agradecimento: 'Já sei o que falta na despensa. Muito obrigada!',
    aprendizado: 'O operador in verifica se um valor está numa lista, e not in verifica se não está. O resultado é verdadeiro ou falso, ideal para usar no if.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('produtos'), OP('='), PON('['), VAL('"leite"'), PON(','), VAL('"arroz"'), PON(']')],
        distratores: [PON('('), VAL('"ovo"')],
        dica: 'Guarde a lista da despensa: variável, =, colchete aberto, os dois itens separados por vírgula e colchete fechado.'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAL('"ovo"'), OP('not'), OP('in'), VAR('produtos'), PON(':')],
        distratores: [OP('and'), VAL('"leite"')],
        dica: 'O not in pergunta se o item NÃO está na lista: if, "ovo", not, in, a variável da lista e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Comprar ovo"'), PON(')')],
        distratores: [VAL('"Tem ovo"')],
        dica: 'Só roda se o ovo não estiver na lista (recuada).'
      }
    ]
  },

  {
    id: 'gastos',
    titulo: 'Soma dos gastos',
    resumo: 'A Saldo Certo quer somar os gastos de um cliente.',
    cliente: { empresa: 'Saldo Certo Contabilidade', setor: 'Contabilidade', contato: 'Victoria', cargo: 'Contadora', cor: '#b388ff' },
    email: {
      assunto: 'Pedido: soma dos gastos do mês',
      notaGerente: 'O for também percorre listas: ele pega um item de cada vez.',
      paragrafos: [
        'Olá, é a Victoria de novo!',
        'Um cliente teve três gastos neste mês: 120, 80 e 50. Preciso somar tudo para fechar o balanço.',
        'Em vez de somar na mão, queria que o sistema percorresse a lista de gastos e acumulasse o total.'
      ],
      pedidos: [
        'Guardar a lista de gastos',
        'Começar o total em zero',
        'Percorrer a lista somando cada gasto',
        'Mostrar o total'
      ],
      assinatura: 'Victoria · Saldo Certo Contabilidade'
    },
    arquivo: 'gastos.py',
    saida: '250',
    agradecimento: 'Exatamente o total que eu precisava. Obrigada!',
    aprendizado: 'O for percorre uma lista item por item: a variável do for (g) assume o valor de cada item a cada volta.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('gastos'), OP('='), PON('['), VAL('120'), PON(','), VAL('80'), PON(','), VAL('50'), PON(']')],
        distratores: [PON('('), VAL('500')],
        dica: 'Guarde os três gastos numa lista: variável, =, colchete aberto, os valores separados por vírgula e colchete fechado.'
      },
      {
        indent: 0,
        blocos: [VAR('total'), OP('='), VAL('0')],
        distratores: [OP('=='), VAL('250')],
        dica: 'Comece o total em zero.'
      },
      {
        indent: 0,
        blocos: [CTRL('for'), VAR('g'), CTRL('in'), VAR('gastos'), PON(':')],
        distratores: [CTRL('while'), FUN('range(')],
        dica: 'Percorra a lista: for, uma variável para cada item (g), in, a lista e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [VAR('total'), OP('='), VAR('total'), OP('+'), VAR('g')],
        distratores: [OP('-'), VAR('gastos')],
        dica: 'A cada volta, some o item atual (g) ao total. Fica recuada, pois faz parte da repetição.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('total'), PON(')')],
        distratores: [VAR('g'), FUN('input(')],
        dica: 'Fora do for (sem recuo): mostre o total.'
      }
    ]
  },

  {
    id: 'aprovados',
    titulo: 'Aprovados na prova',
    resumo: 'Pedido interno: contar quantos da equipe passaram na prova.',
    cliente: { empresa: EMPRESA, setor: 'Pedido interno', contato: GERENTE, cargo: 'Gerente', cor: '#ffd166' },
    email: {
      interno: true,
      assunto: 'Pedido interno: quantos foram aprovados?',
      paragrafos: [
        'Estagiário(a), antes de fechar o dia, preciso de uma conta.',
        'A equipe fez uma prova de segurança e tirou as notas 7, 4, 9 e 5. Quem tirou 6 ou mais foi aprovado.',
        'Quero saber quantos foram aprovados.'
      ],
      pedidos: [
        'Guardar a lista de notas',
        'Começar a contagem de aprovados em zero',
        'Percorrer as notas e contar as que são 6 ou mais',
        'Mostrar o total de aprovados'
      ],
      assinatura: `${GERENTE} · Gerente da ${EMPRESA}`
    },
    arquivo: 'aprovados.py',
    saida: '2',
    agradecimento: 'Dois aprovados, exatamente o que eu esperava. Bom trabalho hoje!',
    aprendizado: 'Um if dentro de um for filtra os itens da lista: só os que passam na condição entram na contagem.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('notas'), OP('='), PON('['), VAL('7'), PON(','), VAL('4'), PON(','), VAL('9'), PON(','), VAL('5'), PON(']')],
        distratores: [PON('('), VAL('6')],
        dica: 'Guarde as quatro notas numa lista, separadas por vírgula.'
      },
      {
        indent: 0,
        blocos: [VAR('aprovados'), OP('='), VAL('0')],
        distratores: [OP('=='), VAL('2')],
        dica: 'Comece a contagem de aprovados em zero.'
      },
      {
        indent: 0,
        blocos: [CTRL('for'), VAR('n'), CTRL('in'), VAR('notas'), PON(':')],
        distratores: [CTRL('while'), VAR('aprovados')],
        dica: 'Percorra a lista de notas: for, n, in, a lista e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [CTRL('if'), VAR('n'), OP('>='), VAL('6'), PON(':')],
        distratores: [OP('>'), OP('==')],
        dica: 'Dentro do for (recuada): só interessa quem tirou 6 ou mais. if, n, >=, 6 e os dois-pontos.'
      },
      {
        indent: 2,
        blocos: [VAR('aprovados'), OP('='), VAR('aprovados'), OP('+'), VAL('1')],
        distratores: [OP('-'), VAL('6')],
        dica: 'Dentro do if (mais recuada ainda): some 1 aos aprovados.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('aprovados'), PON(')')],
        distratores: [VAR('n'), FUN('input(')],
        dica: 'Fora do for (sem recuo): mostre quantos foram aprovados.'
      }
    ]
  }
];

const SERVICOS_DIA_3 = [
  {
    id: 'bug-totem',
    tipo: 'bug',
    titulo: 'Mensagem trocada no totem',
    resumo: 'O totem do Café Aurora mostra a mensagem com as partes invertidas.',
    cliente: { empresa: 'Café Aurora', setor: 'Cafeteria', contato: 'Bia', cargo: 'Proprietária', cor: '#f783ac' },
    email: {
      assunto: 'Socorro: o totem mostra a mensagem errada',
      notaGerente: 'Dia de caça ao bug! Leia o pedido, compare o que aparece com o que deveria aparecer, clique na linha com defeito e depois conserte montando a linha certa.',
      paragrafos: [
        'Oi! Aqui é a Bia, do Café Aurora.',
        'O totem que vocês programaram está mostrando a mensagem embaralhada: o nome da loja aparece antes da saudação.',
        'Dá uma olhada no código?'
      ],
      assinatura: 'Bia · Café Aurora'
    },
    arquivo: 'totem.py',
    saida: 'Bem-vindo ao Café Aurora',
    saidaComBug: 'Café AuroraBem-vindo ao ',
    agradecimento: 'Agora sim: bem-vindo ao Café Aurora! Obrigada pela rapidez.',
    aprendizado: 'Bug de ordem: o resultado muda quando a ordem dos valores muda. Ler o código linha por linha, na ordem em que o computador executa, ajuda a achar o problema.',
    defeito: {
      linha: 2,
      blocos: [FUN('print('), VAR('loja'), OP('+'), VAR('saudacao'), PON(')')],
      dicaBusca: 'Compare a tela com o esperado: a mensagem saiu com as partes invertidas. Qual linha monta a mensagem?'
    },
    linhas: [
      { indent: 0, blocos: [VAR('loja'), OP('='), VAL('"Café Aurora"')] },
      { indent: 0, blocos: [VAR('saudacao'), OP('='), VAL('"Bem-vindo ao "')] },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('saudacao'), OP('+'), VAR('loja'), PON(')')],
        distratores: [FUN('input('), OP('-')],
        dica: 'As duas partes estão na ordem errada. Monte a linha com a saudação primeiro e o nome da loja depois.'
      }
    ]
  },

  {
    id: 'bug-ponto',
    tipo: 'bug',
    titulo: 'Atrasado que parece pontual',
    resumo: 'O ponto da Veloz Logística disse que um motorista atrasado chegou no horário.',
    cliente: { empresa: 'Veloz Logística', setor: 'Logística', contato: 'Caio', cargo: 'Coordenador de frota', cor: '#4cc9f0' },
    email: {
      assunto: 'Socorro: o ponto está dizendo besteira',
      notaGerente: 'Alguns bugs não travam o programa: ele roda, mas dá a resposta errada. Teste mentalmente com o valor do pedido.',
      paragrafos: [
        'Fala! Aqui é o Caio, da Veloz Logística.',
        'O ponto eletrônico disse que um motorista chegou no horário, mas ele chegou às 11h! O limite é 9h.',
        'Pode revisar o código?'
      ],
      assinatura: 'Caio · Veloz Logística'
    },
    arquivo: 'ponto.py',
    saida: 'Chegou atrasado',
    saidaComBug: 'Chegou no horário',
    agradecimento: 'Agora o sistema não deixa ninguém atrasado passar batido. Valeu!',
    aprendizado: 'Bug de comparação: um operador trocado (>= no lugar de <=) inverte o resultado. Teste o código com valores para os quais você já sabe a resposta.',
    defeito: {
      linha: 1,
      blocos: [CTRL('if'), VAR('hora'), OP('>='), VAL('9'), PON(':')],
      dicaBusca: 'O motorista chegou às 11h, mas o sistema disse que foi no horário. Qual linha decide isso?'
    },
    linhas: [
      { indent: 0, blocos: [VAR('hora'), OP('='), VAL('11')] },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('hora'), OP('<='), VAL('9'), PON(':')],
        distratores: [OP('>='), OP('<')],
        dica: 'Só chega no horário quem chega até as 9h. Escolha o operador que representa "menor ou igual".'
      },
      { indent: 1, blocos: [FUN('print('), VAL('"Chegou no horário"'), PON(')')] },
      { indent: 0, blocos: [CTRL('else'), PON(':')] },
      { indent: 1, blocos: [FUN('print('), VAL('"Chegou atrasado"'), PON(')')] }
    ]
  },

  {
    id: 'bug-estoque',
    tipo: 'bug',
    titulo: 'Variável com nome errado',
    resumo: 'O sistema de estoque da Mercearia Estrela parou com uma mensagem de erro.',
    cliente: { empresa: 'Mercearia Estrela', setor: 'Comércio de bairro', contato: 'Dona Lúcia', cargo: 'Proprietária', cor: '#6ee7a0' },
    email: {
      assunto: 'Socorro: apareceu um erro no estoque',
      notaGerente: 'Esse tipo de bug é fácil de reconhecer: o Python avisa o nome do erro. Leia a mensagem com atenção, ela entrega pistas.',
      paragrafos: [
        'Boa tarde, meu bem! Aqui é a Lúcia.',
        'O sistema do estoque parou de funcionar e apareceu uma mensagem em inglês, algo sobre um nome que não foi definido.',
        'Será que vocês conseguem consertar?'
      ],
      assinatura: 'Lúcia · Mercearia Estrela'
    },
    arquivo: 'estoque.py',
    saida: 'Repor estoque',
    saidaComBug: "NameError: name 'estoques' is not defined",
    agradecimento: 'Voltou a funcionar! Que alívio, meu bem. Obrigada!',
    aprendizado: 'NameError: usar uma variável que nunca foi criada (geralmente por erro de digitação) faz o programa parar. O nome precisa ser idêntico ao de quando a variável foi criada.',
    defeito: {
      linha: 1,
      blocos: [CTRL('if'), VAR('estoques'), OP('>'), VAL('0'), PON(':')],
      dicaBusca: 'O erro fala de um nome que não existe. Qual linha usa uma variável escrita diferente da que foi criada?'
    },
    linhas: [
      { indent: 0, blocos: [VAR('estoque'), OP('='), VAL('0')] },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('estoque'), OP('>'), VAL('0'), PON(':')],
        distratores: [VAR('estoques'), OP('<')],
        dica: 'O nome da variável está escrito diferente de onde ela foi criada. Use a peça com o nome exato.'
      },
      { indent: 1, blocos: [FUN('print('), VAL('"Vender produto"'), PON(')')] },
      { indent: 0, blocos: [CTRL('else'), PON(':')] },
      { indent: 1, blocos: [FUN('print('), VAL('"Repor estoque"'), PON(')')] }
    ]
  },

  {
    id: 'bug-orcamento',
    tipo: 'bug',
    titulo: 'Conta que não fecha',
    resumo: 'O alerta de orçamento da Saldo Certo não aparece, mesmo com o limite estourado.',
    cliente: { empresa: 'Saldo Certo Contabilidade', setor: 'Contabilidade', contato: 'Victoria', cargo: 'Contadora', cor: '#b388ff' },
    email: {
      assunto: 'Socorro: o alerta de orçamento sumiu',
      notaGerente: 'O bug mais traiçoeiro é o silencioso: nenhum erro, nenhuma mensagem, só um resultado que não aparece.',
      paragrafos: [
        'Olá, é a Victoria!',
        'O cliente comprou 5 itens de 450 e o orçamento é de 2000, então o alerta de "Orçamento estourado" deveria aparecer. Mas a tela ficou em branco.',
        'Consegue achar o problema?'
      ],
      assinatura: 'Victoria · Saldo Certo Contabilidade'
    },
    arquivo: 'orcamento.py',
    saida: 'Orçamento estourado',
    saidaComBug: '',
    agradecimento: 'O alerta voltou a aparecer. Você salvou meu fechamento!',
    aprendizado: 'Bug de cálculo: o operador errado (+ no lugar de *) gera um valor errado, e a condição seguinte falha em silêncio. Nem todo bug mostra erro.',
    defeito: {
      linha: 2,
      blocos: [VAR('gasto'), OP('='), VAR('preco'), OP('+'), VAR('quantidade')],
      dicaBusca: 'Nada apareceu na tela. Procure a linha que calcula o gasto total.'
    },
    linhas: [
      { indent: 0, blocos: [VAR('preco'), OP('='), VAL('450')] },
      { indent: 0, blocos: [VAR('quantidade'), OP('='), VAL('5')] },
      {
        indent: 0,
        blocos: [VAR('gasto'), OP('='), VAR('preco'), OP('*'), VAR('quantidade')],
        distratores: [OP('+'), OP('-')],
        dica: 'O gasto total é preço vezes quantidade, e não preço mais quantidade.'
      },
      { indent: 0, blocos: [CTRL('if'), VAR('gasto'), OP('>'), VAL('2000'), PON(':')] },
      { indent: 1, blocos: [FUN('print('), VAL('"Orçamento estourado"'), PON(')')] }
    ]
  },

  {
    id: 'bug-acesso',
    tipo: 'bug',
    titulo: 'Porta que abre demais',
    resumo: 'Alguém sem permissão conseguiu entrar na sala de servidores da Nuvem Segura.',
    cliente: { empresa: 'Nuvem Segura', setor: 'Hospedagem de sites', contato: 'Rui', cargo: 'Analista de TI', cor: '#ff6b6b' },
    email: {
      assunto: 'Urgente: porta liberada para quem não podia',
      notaGerente: 'Esse bug é um problema de segurança. Em sistemas de acesso, uma condição errada pode liberar a pessoa errada.',
      paragrafos: [
        'E aí! Aqui é o Rui, da Nuvem Segura.',
        'Uma pessoa com nível de acesso 1 conseguiu abrir a sala de servidores. O mínimo é nível 2, e o crachá precisa estar ativo.',
        'Preciso que o código seja corrigido hoje.'
      ],
      assinatura: 'Rui · Nuvem Segura'
    },
    arquivo: 'acesso.py',
    saida: 'Acesso negado',
    saidaComBug: 'Acesso liberado',
    agradecimento: 'Porta trancada para quem não pode. Obrigado, você é rápido!',
    aprendizado: 'Bug lógico: o or abre a porta se UMA das condições for verdadeira, enquanto o and exige as duas. Escolher o conector errado muda quem passa.',
    defeito: {
      linha: 2,
      blocos: [CTRL('if'), VAR('nivel'), OP('>='), VAL('2'), OP('or'), VAR('ativo'), PON(':')],
      dicaBusca: 'Alguém com nível 1 entrou. Qual linha decide quem pode entrar?'
    },
    linhas: [
      { indent: 0, blocos: [VAR('nivel'), OP('='), VAL('1')] },
      { indent: 0, blocos: [VAR('ativo'), OP('='), VAL('True')] },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('nivel'), OP('>='), VAL('2'), OP('and'), VAR('ativo'), PON(':')],
        distratores: [OP('or'), OP('<=')],
        dica: 'A porta só deve abrir se o nível for suficiente E o crachá estiver ativo. Troque o conector entre as duas condições.'
      },
      { indent: 1, blocos: [FUN('print('), VAL('"Acesso liberado"'), PON(')')] },
      { indent: 0, blocos: [CTRL('else'), PON(':')] },
      { indent: 1, blocos: [FUN('print('), VAL('"Acesso negado"'), PON(')')] }
    ]
  },

  {
    id: 'bug-relatorio',
    tipo: 'bug',
    titulo: 'Programa que nem roda',
    resumo: 'Pedido interno: o relatório da semana parou de funcionar.',
    cliente: { empresa: EMPRESA, setor: 'Pedido interno', contato: GERENTE, cargo: 'Gerente', cor: '#ffd166' },
    email: {
      interno: true,
      assunto: 'Pedido interno: o relatório não roda',
      paragrafos: [
        'Estagiário(a), o relatório da equipe parou de funcionar logo ao iniciar.',
        'Aparece uma mensagem de erro de sintaxe e nada mais. Esse é o último bug do dia, e talvez o mais simples de achar.',
        'Se resolver, você mostrou que sabe caçar bugs de verdade.'
      ],
      assinatura: `${GERENTE} · Gerente da ${EMPRESA}`
    },
    arquivo: 'relatorio.py',
    saida: '30',
    saidaComBug: "SyntaxError: expected ':'",
    agradecimento: 'Relatório de volta ao ar. Você tem jeito para isso!',
    aprendizado: 'Erro de sintaxe: o Python nem consegue começar a executar. Linhas que abrem um bloco (for, if, else, def) precisam terminar com dois-pontos.',
    defeito: {
      linha: 1,
      blocos: [CTRL('for'), VAR('dia'), CTRL('in'), FUN('range('), VAL('3'), PON(')')],
      dicaBusca: 'O programa nem chega a rodar. Procure a linha que abre um bloco.'
    },
    linhas: [
      { indent: 0, blocos: [VAR('total'), OP('='), VAL('0')] },
      {
        indent: 0,
        blocos: [CTRL('for'), VAR('dia'), CTRL('in'), FUN('range('), VAL('3'), PON(')'), PON(':')],
        distratores: [CTRL('while'), VAL('30')],
        dica: 'Toda linha que abre um bloco (for, if, while) termina com dois-pontos. Falta a peça do final.'
      },
      { indent: 1, blocos: [VAR('total'), OP('='), VAR('total'), OP('+'), VAL('10')] },
      { indent: 0, blocos: [FUN('print('), VAR('total'), PON(')')] }
    ]
  }
];

const DEFINICOES_DIAS = [
  {
    semana: 'Segunda',
    titulo: 'Primeiro dia',
    subtitulo: 'Bem-vindo à Logicompany',
    horarios: ['08:30', '09:20', '10:10', '11:00', '13:40', '15:10', '16:40'],
    intervaloApos: 3,
    abertura: [
      { falante: 'Narrador', texto: 'Segunda-feira, 08:00. Seu primeiro dia como estagiário(a) na Logicompany começa agora.' }
    ],
    almoco: { falante: 'Malu', texto: 'Hora do almoço! Vá comer alguma coisa. A tarde ainda tem três pedidos esperando.' },
    fechamento: [
      { falante: GERENTE, texto: 'Primeiro dia concluído! Você mandou bem em todos os pedidos. Descanse: amanhã os desafios ficam maiores.' }
    ],
    servicos: SERVICOS_DIA_1
  },
  {
    semana: 'Terça',
    titulo: 'Mais decisões e listas',
    subtitulo: 'Segundo dia',
    horarios: ['08:30', '09:40', '10:50', '13:30', '15:00', '16:30'],
    intervaloApos: 2,
    abertura: [
      { falante: GERENTE, texto: 'Bom dia! Hoje é o seu segundo dia. O que achou do primeiro?' },
      { falante: GERENTE, texto: 'Hoje os pedidos ficam um pouco mais complexos: vamos trabalhar com listas e com mais formas de tomar decisões.' }
    ],
    pergunta: { dia: 1, texto: 'Como foi o primeiro dia?', opcoes: ['Tranquilo', 'Desafiador', 'Difícil'] },
    almoco: { falante: 'Malu', texto: 'Hora do almoço! A manhã foi puxada, hein? Descanse um pouco.' },
    fechamento: [
      { falante: GERENTE, texto: 'Segundo dia concluído. Amanhã a coisa muda de figura: alguns clientes ligaram reclamando de defeitos.' }
    ],
    servicos: SERVICOS_DIA_2
  },
  {
    semana: 'Quarta',
    titulo: 'Caça ao bug',
    subtitulo: 'Terceiro dia',
    horarios: ['08:30', '09:40', '10:50', '13:30', '15:00', '16:30'],
    intervaloApos: 2,
    abertura: [
      { falante: GERENTE, texto: 'Bom dia! Como foi o dia de ontem?' },
      { falante: GERENTE, texto: 'Hoje o telefone não parou: alguns códigos que entregamos têm defeitos. Sua missão é caçar os bugs.' },
      { falante: 'Malu', texto: 'Uma dica: leia o código linha por linha, na ordem em que o computador executa.' }
    ],
    pergunta: { dia: 2, texto: 'Como foi o segundo dia?', opcoes: ['Tranquilo', 'Desafiador', 'Difícil'] },
    almoco: { falante: 'Malu', texto: 'Hora do almoço! Depois dele, ainda tem mais três bugs para caçar.' },
    fechamento: [
      { falante: GERENTE, texto: 'Todos os bugs corrigidos! Você já começa a pensar como quem testa e protege sistemas.' }
    ],
    continua: 'Continua... Em breve: Dia 4 · Segurança',
    servicos: SERVICOS_DIA_3
  }
];

const montarDias = (definicoes) => {
  let indice = 0;
  return definicoes.map((definicao, posicao) => {
    const servicos = definicao.servicos.map((servico, i) => {
      servico.dia = posicao + 1;
      servico.horario = definicao.horarios[i];
      servico.ordemNoDia = i + 1;
      servico.totalNoDia = definicao.servicos.length;
      servico.email.hora = `${definicao.semana.slice(0, 3)}, ${servico.horario}`;
      if (servico.tipo === 'bug') {
        servico.email.obtido = servico.saidaComBug;
        servico.email.esperado = servico.saida;
        servico.email.pedidos = servico.email.pedidos || PEDIDOS_BUG;
      }
      return servico;
    });
    const dia = { ...definicao, numero: posicao + 1, servicos, indiceInicial: indice };
    indice += servicos.length;
    return dia;
  });
};

export const DIAS = montarDias(DEFINICOES_DIAS);
export const NIVEIS_NORMAIS = DIAS.flatMap(d => d.servicos);

export const NIVEIS_HARD = [
  {
    id: 'hard-reposicao',
    hard: true,
    tempoLimite: 180,
    titulo: 'Reposição inteligente',
    resumo: 'A Mercearia Estrela quer saber em quantos dias o leite vai acabar.',
    cliente: { empresa: 'Mercearia Estrela', setor: 'Comércio de bairro', contato: 'Dona Lúcia', cargo: 'Proprietária', cor: '#6ee7a0' },
    email: {
      assunto: 'Desafio: em quantos dias o estoque acaba?',
      hora: 'Qui, 10:15',
      notaGerente: 'Bem-vindo(a) ao nível hard! Os pedidos agora são mais complexos e têm cronômetro. Respire fundo: dá para pausar, e estourar o tempo não é game over.',
      paragrafos: [
        'Oi de novo, meu bem! Aqui é a Lúcia, da Mercearia Estrela.',
        'Tenho 10 caixas de leite no estoque e vendo 3 por dia. Quero saber em quantos dias o leite vai acabar para fazer o pedido ao fornecedor antes disso.',
        'Dá para o sistema repetir a conta dia após dia, até o estoque chegar a zero ou menos, contando os dias?'
      ],
      pedidos: [
        'Guardar o estoque inicial (10) e começar a contagem de dias em zero',
        'Enquanto houver estoque, tirar 3 caixas e contar mais um dia',
        'Mostrar quantos dias se passaram'
      ],
      assinatura: 'Lúcia · Mercearia Estrela'
    },
    arquivo: 'reposicao.py',
    saida: '4',
    agradecimento: 'Perfeito! Agora sei que preciso fazer o pedido antes do quarto dia. Obrigada!',
    aprendizado: 'O while repete um bloco enquanto a condição for verdadeira. Ao contrário do for, não sabemos de antemão quantas voltas serão: o estoque decide quando parar.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('estoque'), OP('='), VAL('10')],
        distratores: [OP('=='), VAL('3')],
        dica: 'Guarde o estoque inicial de caixas numa variável: variável, = e o número 10.'
      },
      {
        indent: 0,
        blocos: [VAR('dias'), OP('='), VAL('0')],
        distratores: [VAL('1'), OP('+')],
        dica: 'Crie o contador de dias, começando em zero.'
      },
      {
        indent: 0,
        blocos: [CTRL('while'), VAR('estoque'), OP('>'), VAL('0'), PON(':')],
        distratores: [CTRL('if'), OP('<')],
        dica: 'Repita enquanto houver estoque: while (roxa), a variável estoque, o operador >, o número 0 e os dois-pontos. O while volta a testar a condição a cada volta.'
      },
      {
        indent: 1,
        blocos: [VAR('estoque'), OP('='), VAR('estoque'), OP('-'), VAL('3')],
        distratores: [OP('+'), VAL('10')],
        dica: 'Dentro do while (recuada), tire 3 caixas: estoque recebe estoque - 3.'
      },
      {
        indent: 1,
        blocos: [VAR('dias'), OP('='), VAR('dias'), OP('+'), VAL('1')],
        distratores: [OP('-'), VAL('0')],
        dica: 'Ainda dentro do while (recuada), conte mais um dia: dias recebe dias + 1.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('dias'), PON(')')],
        distratores: [VAR('estoque'), FUN('input(')],
        dica: 'Fora do while (sem recuo), mostre quantos dias se passaram.'
      }
    ]
  },

  {
    id: 'hard-premium',
    hard: true,
    tempoLimite: 150,
    titulo: 'Entregas premium',
    resumo: 'A Veloz Logística quer contar quantas entregas do dia são premium.',
    cliente: { empresa: 'Veloz Logística', setor: 'Logística', contato: 'Caio', cargo: 'Coordenador de frota', cor: '#4cc9f0' },
    email: {
      assunto: 'Desafio: contagem de entregas premium',
      hora: 'Qui, 15:40',
      notaGerente: 'Mais um desafio: agora com um if dentro de um for. Pense em qual bloco fica dentro de qual.',
      paragrafos: [
        'Fala de novo! Aqui é o Caio, da Veloz Logística.',
        'Hoje saíram 7 entregas, numeradas de 1 a 7. A regra da casa: toda entrega com número múltiplo de 3 (a 3ª, a 6ª...) é premium e rende um bônus ao motorista.',
        'Preciso que o sistema percorra as entregas e conte quantas são premium.'
      ],
      pedidos: [
        'Começar o contador de entregas premium em zero',
        'Percorrer as entregas de 1 a 7',
        'A cada entrega com número múltiplo de 3, somar 1 ao contador',
        'Mostrar o total de entregas premium'
      ],
      assinatura: 'Caio · Veloz Logística'
    },
    arquivo: 'premium.py',
    saida: '2',
    agradecimento: 'Contagem certinha! Os bônus dos motoristas saem sem erro hoje. Valeu!',
    aprendizado: 'Estruturas aninhadas: um if dentro de um for. O operador % (resto da divisão) identifica múltiplos: n % 3 == 0 é verdadeiro quando n é múltiplo de 3.',
    linhas: [
      {
        indent: 0,
        blocos: [VAR('premium'), OP('='), VAL('0')],
        distratores: [OP('=='), VAL('1')],
        dica: 'Comece o contador de entregas premium em zero.'
      },
      {
        indent: 0,
        blocos: [CTRL('for'), VAR('entrega'), CTRL('in'), FUN('range('), VAL('1'), PON(','), VAL('8'), PON(')'), PON(':')],
        distratores: [CTRL('while'), VAL('7')],
        dica: 'Percorra as entregas de 1 a 7: for, a variável entrega, in, range( com 1, vírgula, 8 e o parêntese, e os dois-pontos. O range para antes do último número: range(1, 8) vai de 1 até 7.'
      },
      {
        indent: 1,
        blocos: [CTRL('if'), VAR('entrega'), OP('%'), VAL('3'), OP('=='), VAL('0'), PON(':')],
        distratores: [OP('='), OP('/')],
        dica: 'Dentro do for (recuada): o operador % dá o resto da divisão. Se o resto da divisão por 3 é 0 (entrega % 3 == 0), a entrega é a 3ª, a 6ª... Atenção: == compara, = atribui.'
      },
      {
        indent: 2,
        blocos: [VAR('premium'), OP('='), VAR('premium'), OP('+'), VAL('1')],
        distratores: [OP('-'), VAL('3')],
        dica: 'Dentro do if (mais recuada ainda): some 1 ao contador premium.'
      },
      {
        indent: 0,
        blocos: [FUN('print('), VAR('premium'), PON(')')],
        distratores: [VAR('entrega'), FUN('input(')],
        dica: 'Fora do for (sem recuo): mostre quantas entregas premium houve.'
      }
    ]
  },

  {
    id: 'hard-desconto',
    hard: true,
    tempoLimite: 150,
    titulo: 'Função de desconto',
    resumo: 'A Saldo Certo quer uma função que aplique desconto às mensalidades.',
    cliente: { empresa: 'Saldo Certo Contabilidade', setor: 'Contabilidade', contato: 'Victoria', cargo: 'Contadora', cor: '#b388ff' },
    email: {
      assunto: 'Desafio: função para aplicar desconto',
      hora: 'Sex, 09:10',
      notaGerente: 'Último desafio: funções! Uma função guarda um trecho de código com nome para ser usado quando precisar.',
      paragrafos: [
        'Oi, é a Victoria de novo!',
        'Os clientes do escritório ganham 20 de desconto na mensalidade quando pagam à vista. Em vez de repetir essa conta toda vez, quero uma função que aplique o desconto a qualquer valor.',
        'Quero testar com uma mensalidade de 150: se o valor final ficar abaixo de 140, o sistema deve avisar que o desconto foi aplicado.'
      ],
      pedidos: [
        'Criar uma função que recebe um valor e devolve o valor menos 20',
        'Usar a função com o valor 150 e guardar o resultado',
        'Se o resultado for menor que 140, mostrar "Desconto aplicado"'
      ],
      assinatura: 'Victoria · Saldo Certo Contabilidade'
    },
    arquivo: 'desconto.py',
    saida: 'Desconto aplicado',
    agradecimento: 'Agora é só chamar a função para qualquer mensalidade. Obrigada!',
    aprendizado: 'Uma função (def) guarda um trecho de código com nome para ser reutilizado. O return devolve o resultado, e a chamada com_desconto(150) o usa em qualquer lugar.',
    linhas: [
      {
        indent: 0,
        blocos: [CTRL('def'), FUN('com_desconto('), VAR('valor'), PON(')'), PON(':')],
        distratores: [CTRL('for'), FUN('print(')],
        dica: 'Defina a função: def (roxa), o nome da função com o parêntese aberto, o parâmetro valor, o parêntese fechado e os dois-pontos. O parâmetro é o valor que a função recebe.'
      },
      {
        indent: 1,
        blocos: [CTRL('return'), VAR('valor'), OP('-'), VAL('20')],
        distratores: [OP('+'), VAL('150')],
        dica: 'Dentro da função (recuada), devolva o resultado com return: o valor menos 20.'
      },
      {
        indent: 0,
        blocos: [VAR('total'), OP('='), FUN('com_desconto('), VAL('150'), PON(')')],
        distratores: [FUN('desconto('), VAL('20')],
        dica: 'Fora da função (sem recuo), use a função: total recebe o resultado de com_desconto(150), com o valor 150 dentro dos parênteses.'
      },
      {
        indent: 0,
        blocos: [CTRL('if'), VAR('total'), OP('<'), VAL('140'), PON(':')],
        distratores: [OP('>'), VAL('130')],
        dica: 'Pergunte se o total ficou abaixo de 140: if, total, o operador <, o número 140 e os dois-pontos.'
      },
      {
        indent: 1,
        blocos: [FUN('print('), VAL('"Desconto aplicado"'), PON(')')],
        distratores: [VAL('"Sem desconto"')],
        dica: 'Só roda se a condição for verdadeira (recuada): mostre a frase do desconto.'
      }
    ]
  }
];

export const NIVEIS = [...NIVEIS_NORMAIS, ...NIVEIS_HARD];
export const TOTAL_NORMAIS = NIVEIS_NORMAIS.length;

export function linhaParaCodigo(linha) {
  let texto = '';
  linha.blocos.forEach((b, i) => {
    const anterior = i > 0 ? linha.blocos[i - 1] : null;
    const colaComAnterior = [')', ':', ',', ']'].includes(b.texto) ||
      (b.texto === '[' && anterior && anterior.tipo === 'var');
    const anteriorAbre = anterior && (anterior.texto.endsWith('(') || anterior.texto === '[');
    if (i > 0 && !colaComAnterior && !anteriorAbre) texto += ' ';
    texto += b.texto;
  });
  return '    '.repeat(linha.indent) + texto;
}
