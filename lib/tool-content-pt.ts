import type { ToolContent } from './types'

// Brazilian Portuguese (pt-BR) content for the five Phase 1 launch tools.
// Written natively, not translated sentence by sentence. Every number that is a
// benchmark (CPS, ms, PPM, records) traces to lib/stats.ts or to the same cited
// source used on the English page. No invented stats.
//
// `ownerScore` is the [SUA PONTUAÇÃO AQUI] placeholder from the plan: the owner
// will paste his own real result here later. It renders on the live page ONLY
// when non-empty, so leaving it '' keeps the box hidden.

export interface PtToolContent extends ToolContent {
  /** One-line author sentence (pt-BR) shown in the byline. */
  authorNote?: string
  /** [SUA PONTUAÇÃO AQUI] — owner's real result, empty until he adds it. */
  ownerScore?: string
}

export const TOOL_DESCS_PT: Record<string, string> = {
  'cps-test': 'Meça seus cliques por segundo',
  'reaction-time': 'Clique quando a tela ficar verde',
  'aim-trainer': 'Acerte os alvos e treine a precisão',
  'typing-speed': 'Velocidade de digitação em PPM e precisão',
  'spacebar-test': 'Aperte a barra de espaço o mais rápido possível',
}

const AUTHOR_NOTE =
  'Abdul Shakoor é gamer e criador do ToolsBracker, e testa cada ferramenta do site pessoalmente antes de publicar.'

export const TOOL_CONTENT_PT: Record<string, PtToolContent> = {
  // -------------------------------------------------------------------------
  'cps-test': {
    pageTitle: 'Teste de CPS: Cliques Por Segundo Grátis',
    h1: 'Teste de CPS',
    metaDescription:
      'Teste de CPS grátis: descubra quantos cliques por segundo você faz. Funciona no PC e no celular, sem cadastro. Escolha de 1 a 100 segundos.',
    whatIs:
      'O teste de CPS mede quantos cliques por segundo você consegue dar com o mouse. A média da maioria dos jogadores fica entre 6 e 8 cliques por segundo, e quem joga Minecraft PvP de forma competitiva costuma mirar entre 10 e 14. Clique no botão grande abaixo, escolha a duração e veja seu número na hora.',
    howTo: [
      'Escolha a duração do teste, de 1 a 100 segundos. Para comparar com os outros, o teste de 5 ou 10 segundos é o mais usado.',
      'Clique no botão grande para iniciar. O cronômetro começa no primeiro clique.',
      'Clique o mais rápido que conseguir até o tempo acabar.',
      'Veja seu resultado em cliques por segundo e a sua classificação na tela.',
      'Toque em "Jogar de novo" para tentar bater o seu recorde.',
    ],
    goodScore:
      'Um bom CPS depende de quem você compara. Para a maioria dos jogadores, de 6 a 8 cliques por segundo já é a média normal. Quem joga Minecraft PvP de forma competitiva treina para ficar entre 10 e 14 cliques por segundo. Acima disso é raro sem usar técnicas como o butterfly click ou o jitter click. Como referência, o recorde mundial reconhecido pelo Guinness é de 12,67 cliques por segundo, feito por Yiğit "Yigox" Arslan em fevereiro de 2026.',
    tips: [
      'Aqueça a mão por 30 segundos antes de começar. Músculo frio clica mais devagar.',
      'Apoie o pulso na mesa e clique com o dedo, não com o braço inteiro. Movimento menor significa clique mais rápido.',
      'Teste o butterfly click: alterne o indicador e o dedo do meio no mesmo botão para quase dobrar a velocidade.',
      'Um mouse com boa taxa de resposta (1000 Hz) registra cada clique com mais precisão que um mouse de escritório.',
      'Respire e relaxe o ombro. Tensão demais trava o movimento e cansa a mão mais rápido.',
      'Faça séries curtas. Clicar sem parar por muito tempo piora o resultado por causa do cansaço.',
    ],
    sections: [
      {
        heading: 'Para quais jogos o CPS importa',
        paragraphs: [
          'No Minecraft PvP, clicar mais rápido significa dar mais golpes por segundo e segurar o adversário no ar com mais facilidade. É o jogo onde o CPS mais aparece, e muita gente treina o clique só por causa dele.',
          'No Free Fire e em outros jogos de tiro no celular, a velocidade de toque ajuda nas trocas de tiro e na hora de atirar e se mover ao mesmo tempo. Em jogos de clicker e idle, um CPS alto acelera a progressão no começo.',
          'Em CS2 e Valorant o CPS puro importa menos, porque ali o que decide é a mira e o controle de recuo. Ainda assim, treinar o clique melhora o controle fino do dedo, e isso nunca atrapalha.',
        ],
      },
      {
        heading: 'Funciona no celular',
        paragraphs: [
          'O teste conta cada toque na tela do celular, não só os cliques do mouse. A área de teste ignora a rolagem e o zoom enquanto você toca, então dá para apertar rápido sem a página pular.',
          'No celular, a maioria das pessoas usa dois polegares e consegue um número parecido com o do mouse. Se quiser comparar com seus amigos que jogam no PC, use a mesma duração de teste nos dois aparelhos.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Qual é um bom CPS?',
        a: 'Para a maioria dos jogadores, de 6 a 8 cliques por segundo é a média. No Minecraft PvP competitivo, o pessoal treina para ficar entre 10 e 14. Acima de 14 em um teste honesto é nível de elite e quase sempre envolve técnicas como butterfly ou jitter click.',
      },
      {
        q: 'Qual é o CPS médio de uma pessoa?',
        a: 'A média fica entre 6 e 8 cliques por segundo para quem clica de forma normal, com um dedo só. Com um pouco de treino e técnica, chegar a 8 ou 10 é bem possível.',
      },
      {
        q: 'Como aumentar o CPS?',
        a: 'Aqueça a mão antes, apoie o pulso na mesa, clique com o dedo em vez do braço e teste o butterfly click alternando dois dedos. Fazer séries curtas em vez de clicar sem parar também ajuda, porque o cansaço derruba o número.',
      },
      {
        q: 'Qual é o CPS ideal para Minecraft PvP?',
        a: 'A faixa competitiva fica entre 10 e 14 cliques por segundo. Isso costuma ser suficiente para a maioria das situações de combate. Lembre que muitos servidores limitam o CPS, então clicar absurdamente rápido pode não dar vantagem nenhuma.',
      },
      {
        q: 'O butterfly click é proibido?',
        a: 'Depende do servidor. O butterfly click, que alterna dois dedos no mesmo botão, é uma técnica de mão e costuma ser permitido na maioria dos lugares. Já o autoclicker, que clica sozinho por software, é considerado trapaça e dá banimento. Use sempre a sua mão.',
      },
      {
        q: 'Quantos cliques por segundo é o recorde mundial?',
        a: 'O recorde reconhecido pelo Guinness é de 760 cliques em 60 segundos, o que dá 12,67 cliques por segundo, feito por Yiğit "Yigox" Arslan em fevereiro de 2026. Números muito acima disso geralmente vêm de autoclickers e não valem.',
      },
      {
        q: 'O teste de CPS funciona no celular?',
        a: 'Funciona. A área de teste conta cada toque na tela e não deixa a página rolar enquanto você aperta. No celular, muita gente usa dois polegares e consegue um resultado parecido com o do mouse.',
      },
    ],
    relatedTools: ['spacebar-test', 'reaction-time', 'aim-trainer', 'typing-speed'],
    authorNote: AUTHOR_NOTE,
    ownerScore: '', // [SUA PONTUAÇÃO AQUI] — ex.: "Meu melhor foi 9,4 CPS em 5 segundos."
  },

  // -------------------------------------------------------------------------
  'reaction-time': {
    pageTitle: 'Teste de Tempo de Reação Online Grátis',
    h1: 'Teste de Tempo de Reação',
    metaDescription:
      'Teste de reação grátis: clique assim que a tela ficar verde e meça seu reflexo em milissegundos. A média humana fica em torno de 273 ms.',
    whatIs:
      'O teste de reação mede quanto tempo você leva para responder a um estímulo, em milissegundos. Em milhões de testes, a mediana humana fica em torno de 273 ms. A regra é simples: espere a tela vermelha virar verde e clique o mais rápido que conseguir. Cada milissegundo conta.',
    howTo: [
      'Clique na área grande para começar. A tela fica vermelha.',
      'Espere. Em algum momento, entre um e poucos segundos, a tela vai ficar verde.',
      'Clique assim que ela ficar verde. Se clicar antes, o teste reinicia e avisa que você foi cedo demais.',
      'Veja seu tempo em milissegundos e repita algumas vezes para ter uma média confiável.',
    ],
    goodScore:
      'O tempo de reação visual da maioria das pessoas fica entre 200 e 300 ms, com a mediana em torno de 273 ms. Abaixo de 250 ms já é considerado bom. Jogadores que treinam costumam ficar entre 200 e 250 ms, e qualquer coisa abaixo de 200 ms é nível pro. Resultados abaixo de 150 ms em várias tentativas seguidas são de elite e bem difíceis de manter. Vale lembrar que parte do seu tempo é atraso do mouse e da tela, então o número real do seu cérebro costuma ser um pouco menor.',
    tips: [
      'Dormir bem é o que mais muda o resultado. Cansado, seu reflexo cai vários milissegundos.',
      'Jogue em uma tela com boa taxa de atualização. Um monitor de 144 Hz mostra o verde antes de um de 60 Hz.',
      'Não fique só esperando com o dedo travado. Mantenha a mão relaxada e pronta para reagir.',
      'Um pouco de cafeína pode ajudar na hora, mas em excesso deixa a mão trêmula e piora.',
      'Faça várias tentativas e olhe a média, não o melhor número isolado. A consistência é o que importa no jogo.',
      'Treine um pouco todo dia. O reflexo responde bem à prática constante ao longo de semanas.',
    ],
    sections: [
      {
        heading: 'Para quais jogos a reação importa',
        paragraphs: [
          'Em jogos de tiro como CS2, Valorant e Free Fire, a reação decide os duelos. Quem vê o inimigo e atira primeiro leva a melhor, e estamos falando de diferenças de poucos milissegundos.',
          'Em jogos de luta e no Minecraft PvP, reagir rápido a um ataque ou a um movimento do adversário muda o rumo da partida. Até em jogos de corrida a largada e os desvios dependem do seu reflexo.',
          'Reação não é só nascer com ela. Boa parte do que separa um jogador casual de um competitivo é treino, descanso e um setup que não adiciona atraso.',
        ],
      },
      {
        heading: 'Funciona no celular',
        paragraphs: [
          'No celular o teste funciona do mesmo jeito: toque na tela assim que ela ficar verde. A diferença é que a tela do aparelho e o toque podem adicionar um pouco de atraso em comparação com um mouse no PC.',
          'Para comparar com honestidade, teste sempre no mesmo aparelho. Um resultado no celular e outro no PC não são diretamente comparáveis por causa dessa diferença de atraso.',
        ],
      },
      {
        heading: 'O que atrapalha o seu tempo de reação',
        paragraphs: [
          'Sono é o fator que mais pesa. Uma noite mal dormida deixa o seu reflexo mais lento, e isso aparece direto no teste. Jogar de madrugada cansado quase sempre dá números piores do que jogar descansado.',
          'O setup também conta. Um monitor com taxa de atualização baixa mostra o verde alguns milissegundos depois de um monitor rápido, e um mouse ou tela com atraso somam a esse tempo. Parte do número que você vê é do seu equipamento, não do seu cérebro.',
          'Por fim, a sua atenção varia o tempo todo. Distração, ansiedade e até tentar adivinhar quando o verde vai aparecer bagunçam o resultado. Por isso o certo é fazer várias tentativas e olhar a média, que é bem mais confiável que um número solto.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Qual é um bom tempo de reação?',
        a: 'Abaixo de 250 ms já é bom. Jogadores que treinam ficam entre 200 e 250 ms, e abaixo de 200 ms é nível pro. A mediana da maioria das pessoas é em torno de 273 ms.',
      },
      {
        q: 'Qual o tempo de reação médio de uma pessoa?',
        a: 'Em milhões de testes de reação visual, a mediana fica em torno de 273 ms e a média perto de 284 ms. Em condições de laboratório, sem o atraso do mouse e da tela, o número real é ainda menor.',
      },
      {
        q: '200 ms é um bom tempo de reação?',
        a: 'Sim, 200 ms é um ótimo tempo. Está bem abaixo da média humana e já entra na faixa de jogador competitivo. Conseguir isso de forma consistente, e não só em uma tentativa de sorte, é o que vale.',
      },
      {
        q: 'Como melhorar o tempo de reação?',
        a: 'Durma bem, jogue em uma tela com boa taxa de atualização, mantenha a mão relaxada e treine um pouco todos os dias. O descanso costuma mudar mais o resultado do que qualquer outra coisa.',
      },
      {
        q: 'Qual é o tempo de reação dos pro players?',
        a: 'Pro players de jogos de tiro costumam ficar entre 150 e 200 ms de forma consistente. Alguns conseguem resultados ainda menores em tentativas isoladas, mas o segredo deles é a regularidade, não um recorde solto.',
      },
      {
        q: 'Por que meu tempo muda tanto a cada tentativa?',
        a: 'É normal. Atenção, cansaço e até o quanto você antecipou o verde fazem o número variar. Por isso o melhor é fazer várias tentativas e olhar a média, não o valor de uma só.',
      },
    ],
    relatedTools: ['aim-trainer', 'cps-test', 'spacebar-test', 'typing-speed'],
    authorNote: AUTHOR_NOTE,
    ownerScore: '', // [SUA PONTUAÇÃO AQUI] — ex.: "Minha média foi 211 ms em 10 tentativas."
  },

  // -------------------------------------------------------------------------
  'aim-trainer': {
    pageTitle: 'Treino de Mira Online Grátis',
    h1: 'Treino de Mira',
    metaDescription:
      'Treino de mira grátis no navegador: acerte o maior número de alvos em 30 segundos e meça sua precisão. Sem download, funciona no PC e no celular.',
    whatIs:
      'O treino de mira coloca alvos na tela para você acertar o mais rápido e com a maior precisão possível em 30 segundos. É a forma mais simples de aquecer a mira antes de uma ranqueada e de acompanhar sua evolução ao longo do tempo. Clique para começar e tente não errar nenhum.',
    howTo: [
      'Clique na área de jogo para começar. Os 30 segundos começam a contar.',
      'Um alvo aparece. Acerte no centro o mais rápido que conseguir.',
      'Assim que acertar, outro alvo aparece em um lugar diferente. Clicar fora conta como erro.',
      'No fim, veja quantos alvos acertou e a sua precisão em porcentagem.',
      'Repita para tentar manter a precisão alta enquanto aumenta a velocidade.',
    ],
    goodScore:
      'O que mais importa no treino de mira não é só a quantidade de alvos, mas manter a precisão alta enquanto você acelera. Qualquer um acerta muito indo devagar. O desafio real é ser rápido e certeiro ao mesmo tempo. Compare sempre com os seus próprios resultados anteriores: se a sua precisão sobe sem perder velocidade, você está evoluindo. Não existe um número mágico aqui, o objetivo é bater o seu recorde pessoal.',
    tips: [
      'Mire com o braço e o pulso juntos, não só com o pulso. Isso dá mais controle nos alvos distantes.',
      'Ajuste a sua sensibilidade. Sensibilidade alta demais faz você passar do alvo, e baixa demais te deixa lento.',
      'Mantenha a mira perto do centro da tela entre os alvos, assim você percorre menos distância.',
      'Foque em acertar o centro do alvo, não a borda. Precisão vale mais que pressa no longo prazo.',
      'Aqueça com o treino de mira por alguns minutos antes de entrar em uma partida séria.',
      'Respire e relaxe o braço. Tensão faz a mira tremer e derruba a precisão.',
      'Treine um pouco todo dia em vez de muito tempo de uma vez só. A constância rende mais.',
    ],
    sections: [
      {
        heading: 'Para quais jogos o treino de mira ajuda',
        paragraphs: [
          'A mira é o centro de jogos de tiro como CS2, Valorant e Free Fire. Treinar o movimento de clicar no alvo com precisão passa direto para esses jogos, principalmente nos duelos rápidos em que não dá tempo de corrigir.',
          'O treino também ajuda a entender a sua sensibilidade ideal. Se você erra sempre para o mesmo lado, talvez a sensibilidade esteja alta demais. Ajustar isso aqui é mais barato que perder partidas descobrindo no jogo.',
          'Vale lembrar que este é um treino de mira com clique, parecido com o movimento de flick. Ele não substitui treinar o controle de recuo ou o posicionamento dentro de cada jogo, mas é um ótimo aquecimento.',
        ],
      },
      {
        heading: 'Funciona no celular',
        paragraphs: [
          'No celular você toca no alvo em vez de clicar com o mouse. Para jogos de tiro mobile como Free Fire, isso treina a velocidade do polegar e a precisão do toque, que são exatamente o que você usa na partida.',
          'A área de jogo se ajusta ao tamanho da tela, então funciona bem tanto em celular quanto em tablet. Toque com firmeza no centro do alvo para contar como acerto.',
        ],
      },
    ],
    faqs: [
      {
        q: 'O treino de mira funciona mesmo?',
        a: 'Funciona como aquecimento e para acompanhar sua evolução. Repetir o movimento de clicar no alvo com precisão ajuda a mão e os olhos a trabalharem juntos. Não é mágica, mas treinar alguns minutos por dia por algumas semanas costuma render melhora perceptível.',
      },
      {
        q: 'Quanto tempo devo treinar a mira por dia?',
        a: 'De 10 a 15 minutos por dia já é o suficiente para a maioria das pessoas. Constância rende mais que sessões longas e cansativas. Se a mão começar a doer ou a precisão cair muito, pare e descanse.',
      },
      {
        q: 'O treino de mira ajuda no Valorant e no CS2?',
        a: 'Ajuda no aquecimento e no movimento de flick, que é clicar rápido no alvo. Mas CS2 e Valorant também dependem de controle de recuo, posicionamento e conhecimento dos mapas, coisas que você só treina dentro do próprio jogo.',
      },
      {
        q: 'Como achar a minha sensibilidade ideal?',
        a: 'Comece com a sensibilidade que você já usa e ajuste aos poucos. Se você passa do alvo com frequência, abaixe um pouco. Se não consegue virar rápido o bastante, suba. O treino de mira é um bom lugar para testar sem perder partidas.',
      },
      {
        q: 'É melhor ser rápido ou preciso?',
        a: 'Os dois, mas comece pela precisão. Acertar o centro do alvo de forma consistente e depois acelerar rende mais que clicar rápido errando metade. Velocidade sem precisão não ganha duelo.',
      },
      {
        q: 'Dá para treinar a mira no celular?',
        a: 'Dá. No celular você toca nos alvos em vez de clicar, o que treina a velocidade e a precisão do polegar, úteis em jogos como Free Fire. A área de jogo se ajusta ao tamanho da tela do aparelho.',
      },
    ],
    relatedTools: ['reaction-time', 'cps-test', 'spacebar-test', 'typing-speed'],
    authorNote: AUTHOR_NOTE,
    ownerScore: '', // [SUA PONTUAÇÃO AQUI] — ex.: "Acertei 48 alvos com 92% de precisão."
  },

  // -------------------------------------------------------------------------
  'typing-speed': {
    pageTitle: 'Teste de Digitação em Português',
    h1: 'Teste de Digitação',
    metaDescription:
      'Teste de digitação em português grátis: meça suas palavras por minuto (PPM) e a precisão com textos reais, acentos e ç. Sem cadastro.',
    whatIs:
      'O teste de digitação mede quantas palavras por minuto (PPM) você digita e com qual precisão. O texto é em português de verdade, com acentos e ç, então os acentos só contam como certos quando digitados do jeito correto. A média de uma pessoa fica em torno de 40 PPM. Comece a digitar e o cronômetro começa sozinho.',
    howTo: [
      'Clique no campo de texto e comece a digitar a frase que aparece na tela. O cronômetro começa na primeira tecla.',
      'Digite com atenção aos acentos e ao ç. Um "e" no lugar de "é" conta como erro.',
      'As letras certas ficam verdes e as erradas ficam vermelhas, então dá para ver na hora onde você errou.',
      'No fim, veja sua velocidade em PPM e a sua precisão em porcentagem.',
      'Repita com uma frase nova para treinar e tentar melhorar.',
    ],
    goodScore:
      'A velocidade de digitação se mede em palavras por minuto, onde uma palavra equivale a cinco caracteres. A média de uma pessoa fica em torno de 40 PPM. Quem digita sem olhar para o teclado costuma passar de 80 PPM, e profissionais e programadores experientes passam de 100 PPM. Para referência, o recorde verificado é de 317,79 PPM, feito por "przewodowy" no Monkeytype em janeiro de 2026. Mais importante que a velocidade pura é manter a precisão alta, porque corrigir erro também custa tempo.',
    tips: [
      'Use todos os dedos e deixe os indicadores nas teclas F e J, que têm o marcador em relevo. Essa é a base da digitação sem olhar.',
      'Comece devagar e com precisão. A velocidade vem depois, quando os dedos já sabem o caminho.',
      'Não olhe para o teclado. Parece mais difícil no início, mas é o que te faz acelerar de verdade.',
      'Treine os acentos. Em português, á, é, í, ó, ú, â, ê, ô, ã, õ, à e ç aparecem o tempo todo e são onde mais se perde precisão.',
      'Mantenha um ritmo constante em vez de dar arrancadas. Ritmo regular erra menos.',
      'Pratique alguns minutos por dia. A digitação melhora rápido com constância.',
    ],
    sections: [
      {
        heading: 'Por que digitar rápido importa para quem joga',
        paragraphs: [
          'No chat de jogos como League of Legends, CS2 e Valorant, escrever rápido deixa você se comunicar com o time sem tirar o foco da partida. Uma call escrita na hora certa pode valer a rodada.',
          'Para quem faz live ou cria conteúdo, digitar rápido ajuda a responder o chat enquanto joga. E fora dos jogos, a digitação rápida economiza tempo em trabalho, escola e em qualquer coisa que envolva teclado.',
          'Como o teste usa texto em português real, ele treina justamente o que você usa no dia a dia, incluindo os acentos que a maioria dos testes em inglês ignora.',
        ],
      },
      {
        heading: 'Funciona no celular',
        paragraphs: [
          'No celular o teste usa o teclado da tela. A velocidade costuma ser menor que no teclado físico, o que é normal, já que digitar com os polegares é diferente de usar os dez dedos.',
          'Para comparar sua evolução, teste sempre no mesmo tipo de teclado. Um resultado no teclado físico e outro no celular não são diretamente comparáveis.',
        ],
      },
      {
        heading: 'Como treinar os acentos',
        paragraphs: [
          'O português tem muito mais acento que o inglês, e é justamente aí que a maioria das pessoas perde precisão. á, é, í, ó, ú, â, ê, ô, ã, õ, à e o ç aparecem em palavras comuns do dia a dia, então vale treinar esses sinais com atenção.',
          'No teclado ABNT2, o mais comum no Brasil, o ç tem tecla própria e os acentos são feitos apertando o acento antes da vogal. Decorar essa combinação com os dedos é o que separa quem digita rápido e certo de quem para toda hora para corrigir.',
          'Uma dica é não correr nas palavras com acento. Perder meio segundo colocando o acento certo rende mais que digitar rápido e ter que voltar para consertar, porque corrigir erro custa mais tempo do que digitar com calma desde o início.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Qual é uma boa velocidade de digitação?',
        a: 'A média de uma pessoa fica em torno de 40 PPM. Digitar acima de 60 PPM já é bom, acima de 80 PPM é rápido e passar de 100 PPM é nível profissional. Lembre que precisão alta conta tanto quanto velocidade.',
      },
      {
        q: 'Quantas PPM uma pessoa digita em média?',
        a: 'A média fica em torno de 40 palavras por minuto. Quem aprende a digitar sem olhar para o teclado costuma chegar a 70 ou 90 PPM com prática.',
      },
      {
        q: 'Como digitar mais rápido?',
        a: 'Use todos os dedos, mantenha os indicadores nas teclas F e J e pare de olhar para o teclado. Comece devagar priorizando a precisão: a velocidade vem naturalmente quando os dedos decoram o caminho.',
      },
      {
        q: 'O teste conta os acentos?',
        a: 'Conta. O texto é em português de verdade, com á, é, í, ó, ú, â, ê, ô, ã, õ, à e ç. Um acento errado, como "e" no lugar de "é", conta como erro e derruba a sua precisão.',
      },
      {
        q: 'Qual é o recorde de velocidade de digitação?',
        a: 'O recorde verificado é de 317,79 PPM, feito por "przewodowy" na plataforma Monkeytype em janeiro de 2026. Não existe mais uma categoria oficial no Guinness para isso, que foi encerrada em 1987.',
      },
      {
        q: 'Digitar no celular conta da mesma forma?',
        a: 'O teste funciona no celular com o teclado da tela, mas a velocidade costuma ser menor que no teclado físico. Para acompanhar sua evolução, compare sempre resultados no mesmo tipo de teclado.',
      },
    ],
    relatedTools: ['spacebar-test', 'cps-test', 'reaction-time', 'aim-trainer'],
    authorNote: AUTHOR_NOTE,
    ownerScore: '', // [SUA PONTUAÇÃO AQUI] — ex.: "Meu melhor foi 86 PPM com 97% de precisão."
  },

  // -------------------------------------------------------------------------
  'spacebar-test': {
    pageTitle: 'Teste de Barra de Espaço Online',
    h1: 'Teste de Barra de Espaço',
    metaDescription:
      'Teste de barra de espaço grátis: veja quantas vezes você aperta o espaço em 5, 10, 15 ou 30 segundos. Funciona no teclado e no toque do celular.',
    whatIs:
      'O teste de barra de espaço mede quantas vezes você consegue apertar a tecla de espaço em um tempo escolhido. É o primo da tecla do CPS, muito usado por quem joga jogos que dependem de apertar espaço rápido. Aperte a barra de espaço para começar e vá até o tempo acabar.',
    howTo: [
      'Escolha a duração: 5, 10, 15 ou 30 segundos.',
      'Aperte a barra de espaço para iniciar. O cronômetro começa na primeira batida.',
      'Continue apertando o espaço o mais rápido que conseguir até o tempo zerar.',
      'No celular, use o botão de toque que aparece na tela no lugar da tecla.',
      'Veja quantas batidas você fez e a média por segundo no fim.',
    ],
    goodScore:
      'O resultado se mede em batidas por segundo. Quanto mais vezes você aperta o espaço em um tempo curto, melhor. O jeito mais rápido costuma ser alternar dois dedos na barra, parecido com o butterfly click do mouse. Em vez de mirar um número fixo, use o teste para bater o seu próprio recorde: se as suas batidas por segundo sobem de uma tentativa para a outra, você está melhorando.',
    tips: [
      'Alterne dois dedos na barra de espaço em vez de usar só um. Isso quase sempre aumenta a velocidade.',
      'Apoie a mão de forma firme para não perder o ritmo no meio do teste.',
      'Comece com o teste de 5 segundos. É mais fácil manter a velocidade máxima em um tempo curto.',
      'Relaxe o pulso e a mão. Tensão cansa rápido e derruba o número no fim do teste.',
      'Faça pausas entre as tentativas para a mão descansar e render mais.',
    ],
    sections: [
      {
        heading: 'Para quais jogos a barra de espaço importa',
        paragraphs: [
          'Vários jogos usam o espaço o tempo todo: pular no Minecraft e em jogos de plataforma, dar boost ou freio de mão em jogos de corrida, e apertar o espaço repetidamente em alguns minigames e desafios de velocidade.',
          'Quem joga Geometry Dash, jogos de ritmo e títulos de clicker também se beneficia de um espaço rápido e constante. Treinar aqui ajuda a mão a aguentar sequências longas sem perder o ritmo.',
        ],
      },
      {
        heading: 'Funciona no celular',
        paragraphs: [
          'No celular não existe tecla física, então o teste mostra um botão grande de toque. Cada toque conta como uma batida, e a área não deixa a página rolar nem dar zoom enquanto você aperta.',
          'Usar dois polegares no botão costuma dar o melhor resultado no celular, do mesmo jeito que alternar dois dedos na tecla funciona no teclado.',
        ],
      },
      {
        heading: 'Teste de pico ou de resistência',
        paragraphs: [
          'A duração que você escolhe muda o que o teste mede. O teste de 5 segundos mostra a sua velocidade de pico, ou seja, o máximo que a sua mão alcança em um esforço curto. É nele que a maioria das pessoas bate o maior número de batidas por segundo.',
          'Já os testes de 15 e 30 segundos medem resistência. Manter a velocidade por meio minuto é bem mais difícil, porque a mão cansa e o ritmo cai no fim. Se o seu objetivo é aguentar sequências longas de pulo em jogos de plataforma, treine nas durações maiores.',
          'Uma boa rotina é começar com o teste de 5 segundos para aquecer, depois passar para o de 15 ou 30 para treinar o fôlego da mão. Anote os dois números separados, porque eles contam coisas diferentes e não dá para comparar um com o outro.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Qual é uma boa pontuação no teste de barra de espaço?',
        a: 'Não existe um número oficial, então o melhor é comparar com você mesmo. Alternar dois dedos na barra costuma render bem mais batidas por segundo do que usar um dedo só. Se o seu número sobe a cada tentativa, está no caminho certo.',
      },
      {
        q: 'Como apertar o espaço mais rápido?',
        a: 'Alterne dois dedos na barra de espaço em vez de usar um só, mantenha o pulso relaxado e comece com o teste de 5 segundos. Manter a velocidade máxima é mais fácil em um tempo curto.',
      },
      {
        q: 'Qual a diferença entre o teste de espaço e o teste de CPS?',
        a: 'O teste de CPS mede os cliques do mouse e o teste de barra de espaço mede as batidas na tecla de espaço. As técnicas são parecidas, como alternar dois dedos, mas usam músculos diferentes da mão.',
      },
      {
        q: 'O teste de barra de espaço funciona no celular?',
        a: 'Funciona. Como o celular não tem tecla física, aparece um botão grande de toque na tela. Cada toque conta como uma batida e a página não rola enquanto você aperta.',
      },
      {
        q: 'Qual duração devo escolher?',
        a: 'Para comparar sua velocidade de pico, use o teste de 5 segundos. Para testar resistência da mão, vá de 15 ou 30 segundos, onde o cansaço começa a pesar no resultado.',
      },
    ],
    relatedTools: ['cps-test', 'reaction-time', 'typing-speed', 'aim-trainer'],
    authorNote: AUTHOR_NOTE,
    ownerScore: '', // [SUA PONTUAÇÃO AQUI] — ex.: "Fiz 68 batidas em 10 segundos."
  },
}
