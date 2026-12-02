// Widget-level i18n for the five pt-BR launch tools (Phase 1).
//
// The tool COMPONENTS are shared with the English and Spanish pages — we do not
// fork tool logic. Instead each of the five launch widgets takes an optional
// `lang` prop and reads its visible strings from here. Anything not in `pt`
// falls back to English, so the English and Spanish pages are untouched.
//
// Brazilian Portuguese only. Numbers are formatted with the pt-BR locale
// (decimal comma) via `fmtDecimal`. Raw numbers stay raw in code.

export type Lang = 'en' | 'pt'

/** Format a number for display. pt-BR uses a decimal comma. */
export function fmtDecimal(n: number, lang: Lang, digits = 2): string {
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(n)
}

/** Format an integer for display (thousands separator). */
export function fmtInt(n: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'pt' ? 'pt-BR' : 'en-US').format(n)
}

function pick<T>(dict: { en: T; pt: T }, lang: Lang): T {
  return lang === 'pt' ? dict.pt : dict.en
}

// ---------------------------------------------------------------------------
// Localized tier / rating labels
// ---------------------------------------------------------------------------

// Reaction tiers come from lib/stats.ts in English (also used as color keys).
// This maps the English tier label to its pt-BR display label.
export const REACTION_TIER_PT: Record<string, string> = {
  'Elite': 'Elite',
  'Pro level': 'Nível pro',
  'Good': 'Bom',
  'Average': 'Médio',
  'Below average': 'Abaixo da média',
  'Slow': 'Lento',
}

export function reactionTierLabel(enLabel: string, lang: Lang): string {
  return lang === 'pt' ? (REACTION_TIER_PT[enLabel] ?? enLabel) : enLabel
}

// ---------------------------------------------------------------------------
// CPS test
// ---------------------------------------------------------------------------

export interface CpsStrings {
  secondTest: (d: number) => string
  clicks: string
  timeLeft: string
  startCta: string
  running: string
  clicksInSeconds: (clicks: number, d: number) => string
  tryAgain: string
  shareScore: string
  ratings: { godlike: string; amazing: string; good: string; average: string; practice: string }
}

const CPS: { en: CpsStrings; pt: CpsStrings } = {
  en: {
    secondTest: (d) => `${d} second test`,
    clicks: 'Clicks',
    timeLeft: 'Time Left',
    startCta: 'Click here to start!',
    running: 'CLICK CLICK CLICK!',
    clicksInSeconds: (clicks, d) => `${clicks} clicks in ${d}s`,
    tryAgain: 'Try Again',
    shareScore: 'Share Score',
    ratings: { godlike: 'Godlike', amazing: 'Amazing', good: 'Good', average: 'Average', practice: 'Keep Practicing' },
  },
  pt: {
    secondTest: (d) => `teste de ${d} segundo${d === 1 ? '' : 's'}`,
    clicks: 'Cliques',
    timeLeft: 'Tempo restante',
    startCta: 'Clique aqui para começar!',
    running: 'CLICA CLICA CLICA!',
    clicksInSeconds: (clicks, d) => `${fmtInt(clicks, 'pt')} cliques em ${d}s`,
    tryAgain: 'Jogar de novo',
    shareScore: 'Compartilhar',
    ratings: { godlike: 'Insano', amazing: 'Incrível', good: 'Bom', average: 'Médio', practice: 'Continue treinando' },
  },
}

// ---------------------------------------------------------------------------
// Reaction time test
// ---------------------------------------------------------------------------

export interface ReactionStrings {
  last: string
  average: string
  best: string
  startCta: string
  startHint: string
  tooEarly: string
  wait: string
  dontClick: string
  clickNow: string
  avgOverTries: (avg: number, n: number) => string
  tryAgain: string
  shareScore: string
  shareText: (ms: number, n: number, avg: number) => string
  shareTitle: string
}

const REACTION: { en: ReactionStrings; pt: ReactionStrings } = {
  en: {
    last: 'Last',
    average: 'Average',
    best: 'Best',
    startCta: 'Click to start',
    startHint: 'Click as soon as you see green',
    tooEarly: 'Too early! Wait for green.',
    wait: 'Wait for green…',
    dontClick: "Don't click yet!",
    clickNow: 'CLICK NOW!',
    avgOverTries: (avg, n) => `Average: ${avg}ms over ${n} tries`,
    tryAgain: 'Try Again',
    shareScore: 'Share Score',
    shareText: (ms, n, avg) =>
      `My reaction time is ${ms}ms on ToolsBracker! Average over ${n} tries: ${avg}ms. Can you beat it? 👉 toolsbracker.com/reaction-time`,
    shareTitle: 'My Reaction Time',
  },
  pt: {
    last: 'Última',
    average: 'Média',
    best: 'Melhor',
    startCta: 'Clique para começar',
    startHint: 'Clique assim que a tela ficar verde',
    tooEarly: 'Cedo demais! Espere o verde.',
    wait: 'Espere o verde…',
    dontClick: 'Ainda não clique!',
    clickNow: 'CLIQUE AGORA!',
    avgOverTries: (avg, n) => `Média: ${avg} ms em ${n} tentativas`,
    tryAgain: 'Tentar de novo',
    shareScore: 'Compartilhar',
    shareText: (ms, n, avg) =>
      `Meu tempo de reação é ${ms} ms no ToolsBracker! Média em ${n} tentativas: ${avg} ms. Consegue me superar? 👉 toolsbracker.com/pt/teste-de-tempo-de-reacao`,
    shareTitle: 'Meu tempo de reação',
  },
}

// ---------------------------------------------------------------------------
// Aim trainer
// ---------------------------------------------------------------------------

export interface AimStrings {
  hits: string
  misses: string
  accuracy: string
  time: string
  startCta: string
  startHint: string
  hitsMissesIn: (hits: number, misses: number, d: number) => string
  tryAgain: string
  shareScore: string
  shareText: (hits: number, acc: number) => string
  shareTitle: string
  ratings: { pro: string; sharp: string; average: string; needsWork: string; practice: string }
}

const AIM: { en: AimStrings; pt: AimStrings } = {
  en: {
    hits: 'Hits',
    misses: 'Misses',
    accuracy: 'Accuracy',
    time: 'Time',
    startCta: 'Click to start',
    startHint: 'Hit targets for 30 seconds',
    hitsMissesIn: (hits, misses, d) => `${hits} hits / ${misses} misses in ${d}s`,
    tryAgain: 'Try Again',
    shareScore: 'Share Score',
    shareText: (hits, acc) =>
      `I hit ${hits} targets with ${acc}% accuracy in the Aim Trainer on ToolsBracker! Can you beat it? 👉 toolsbracker.com/aim-trainer`,
    shareTitle: 'My Aim Trainer Score',
    ratings: { pro: 'Pro Aim', sharp: 'Sharp', average: 'Average', needsWork: 'Needs Work', practice: 'Keep Practicing' },
  },
  pt: {
    hits: 'Acertos',
    misses: 'Erros',
    accuracy: 'Precisão',
    time: 'Tempo',
    startCta: 'Clique para começar',
    startHint: 'Acerte os alvos por 30 segundos',
    hitsMissesIn: (hits, misses, d) => `${hits} acertos / ${misses} erros em ${d}s`,
    tryAgain: 'Tentar de novo',
    shareScore: 'Compartilhar',
    shareText: (hits, acc) =>
      `Acertei ${hits} alvos com ${acc}% de precisão no treino de mira do ToolsBracker! Consegue me superar? 👉 toolsbracker.com/pt/treino-de-mira`,
    shareTitle: 'Minha pontuação no treino de mira',
    ratings: { pro: 'Mira pro', sharp: 'Afiado', average: 'Médio', needsWork: 'Precisa treinar', practice: 'Continue treinando' },
  },
}

// ---------------------------------------------------------------------------
// Typing speed test
// ---------------------------------------------------------------------------

export interface TypingStrings {
  wpmLabel: string
  accuracy: string
  timeLeft: string
  placeholder: string
  accuracyLine: (acc: number) => string
  tryAgain: string
  shareScore: string
  shareText: (wpm: number, acc: number) => string
  shareTitle: string
  ratings: { pro: string; fast: string; average: string; slow: string; practice: string }
  passages: string[]
}

// Real Brazilian Portuguese passages, written natively for this test. Everyday
// gaming, school and daily-life themes, heavy on accents and ç so typing them
// correctly (with the right accents) is what the accuracy score measures.
const PT_PASSAGES: string[] = [
  'A partida começou tranquila, mas no último round a adrenalina subiu e minha mão até tremeu na hora de mirar.',
  'Antes de entrar na ranqueada eu sempre faço um aquecimento rápido para a mira e os reflexos ficarem afiados.',
  'Meu irmão mais novo vive dizendo que joga melhor que eu, mas quando testamos a velocidade de clique ele perdeu feio.',
  'A conexão caiu bem no meio da jogada e eu levei um tiro na cabeça sem conseguir reagir a tempo.',
  'Depois da aula de matemática, a gente se juntou na lan house do bairro para treinar até a mãe chamar para o jantar.',
  'No celular o jogo fica mais difícil porque a tela é pequena e os dedos escorregam quando a mão está suada.',
  'Troquei o mouse velho por um novo e a diferença na precisão foi gigante, parece até que virei outro jogador.',
  'A professora pediu uma redação sobre tecnologia e eu escrevi justamente sobre como os jogos treinam o cérebro.',
  'Quando o time inteiro usa fone e microfone, a comunicação melhora muito e fica bem mais fácil armar as jogadas.',
  'Fiquei acordado até tarde treinando, só que no dia seguinte estava com tanto sono que mal conseguia acertar nada.',
  'O café da manhã reforçado com pão, ovo e suco de laranja ajuda demais a manter o foco durante o treino da manhã.',
  'A chuva forte lá fora deixou a tarde perfeita para ficar em casa jogando com os amigos pela internet.',
  'Toda vez que eu tento o clique borboleta, meu dedo cansa rápido e a contagem de cliques por segundo despenca.',
  'O ônibus atrasou de novo e eu cheguei correndo na escola, mas pelo menos deu tempo de entregar o trabalho.',
  'Meu avô ficou curioso e quis testar o tempo de reação, e para a surpresa de todos ele foi melhor que a minha prima.',
  'Na final do campeonato o coração disparou e cada segundo parecia uma eternidade enquanto a bomba era desarmada.',
  'A dica que mais funcionou para mim foi relaxar o ombro e respirar fundo antes de cada confronto importante.',
  'Guardei dinheiro durante meses para comprar um teclado melhor e agora cada tecla responde na hora certa.',
  'A vizinha reclamou do barulho da festa, então baixamos o som e continuamos a maratona de jogos em silêncio.',
  'Quando a luz do quarto está boa e a cadeira é confortável, meu desempenho nas partidas melhora sem explicação.',
  'O açaí da esquina é a recompensa favorita da galera depois de uma tarde inteira de treino pesado e suor.',
  'Eu aprendi a digitar mais rápido praticando todo dia, sem olhar para o teclado e sempre corrigindo os erros.',
  'A estratégia do nosso time é segurar o meio do mapa e só avançar quando tivermos vantagem numérica garantida.',
  'Minha mãe acha que eu passo tempo demais na frente da tela, mas ela mesma vive jogando no celular à noite.',
  'A emoção de subir de patente depois de tantas derrotas seguidas é difícil de explicar para quem não joga.',
  'No treino de hoje eu foquei só na precisão, ignorando a velocidade, e os números melhoraram de forma impressionante.',
  'O calor estava insuportável, então liguei o ventilador bem perto e coloquei uma garrafa de água gelada ao lado.',
  'Cada jogador do grupo tem uma função clara, e é essa organização que separa a nossa equipe das outras.',
  'Depois de errar o mesmo pulo umas vinte vezes, finalmente consegui passar da fase e comemorei gritando sozinho.',
  'A paciência é tão importante quanto o talento, porque ninguém melhora de verdade sem treinar com calma e constância.',
  'O professor de educação física explicou que reflexo e coordenação também se treinam fora da tela, correndo e jogando bola.',
  'Antes da prova de português eu revisei a gramática jogando um quiz, e acabou sendo a forma mais divertida de estudar.',
]

const TYPING: { en: TypingStrings; pt: TypingStrings } = {
  en: {
    wpmLabel: 'WPM',
    accuracy: 'Accuracy',
    timeLeft: 'Time Left',
    placeholder: 'Start typing to begin…',
    accuracyLine: (acc) => `${acc}% accuracy`,
    tryAgain: 'Try Again',
    shareScore: 'Share Score',
    shareText: (wpm, acc) =>
      `I typed ${wpm} WPM with ${acc}% accuracy on ToolsBracker! Can you beat it? 👉 toolsbracker.com/typing-speed`,
    shareTitle: 'My Typing Speed',
    ratings: { pro: 'Pro Typist', fast: 'Fast', average: 'Average', slow: 'Slow', practice: 'Keep Practicing' },
    passages: [], // English passages stay in the component
  },
  pt: {
    wpmLabel: 'PPM',
    accuracy: 'Precisão',
    timeLeft: 'Tempo restante',
    placeholder: 'Comece a digitar para iniciar…',
    accuracyLine: (acc) => `${acc}% de precisão`,
    tryAgain: 'Tentar de novo',
    shareScore: 'Compartilhar',
    shareText: (wpm, acc) =>
      `Digitei ${wpm} PPM com ${acc}% de precisão no ToolsBracker! Consegue me superar? 👉 toolsbracker.com/pt/teste-de-digitacao`,
    shareTitle: 'Minha velocidade de digitação',
    ratings: { pro: 'Digitador pro', fast: 'Rápido', average: 'Médio', slow: 'Lento', practice: 'Continue treinando' },
    passages: PT_PASSAGES,
  },
}

// ---------------------------------------------------------------------------
// Spacebar test
// ---------------------------------------------------------------------------

export interface SpacebarStrings {
  hits: string
  hitsPerSec: string
  timeLeft: string
  secondTest: (d: number) => string
  startCta: string
  tapToStart: string
  running: string
  tap: string
  hitsWord: string
  hpsLine: (hps: string) => string
  pressesIn: (hits: number, d: number) => string
  tryAgain: string
  ranks: { insane: string; pro: string; fast: string; average: string; slow: string }
}

const SPACEBAR: { en: SpacebarStrings; pt: SpacebarStrings } = {
  en: {
    hits: 'Hits',
    hitsPerSec: 'Hits/s',
    timeLeft: 'Time Left',
    secondTest: (d) => `${d} second test`,
    startCta: 'Press Spacebar to start!',
    tapToStart: 'Tap to Start',
    running: 'Keep pressing SPACE!',
    tap: 'TAP!',
    hitsWord: 'hits',
    hpsLine: (hps) => `${hps} hits/sec`,
    pressesIn: (hits, d) => `${hits} presses in ${d}s`,
    tryAgain: 'Try Again',
    ranks: { insane: 'Insane', pro: 'Pro', fast: 'Fast', average: 'Average', slow: 'Slow' },
  },
  pt: {
    hits: 'Toques',
    hitsPerSec: 'Toques/s',
    timeLeft: 'Tempo restante',
    secondTest: (d) => `teste de ${d} segundos`,
    startCta: 'Aperte a barra de espaço para começar!',
    tapToStart: 'Toque para começar',
    running: 'Continue apertando ESPAÇO!',
    tap: 'TOQUE!',
    hitsWord: 'toques',
    hpsLine: (hps) => `${hps} toques/s`,
    pressesIn: (hits, d) => `${fmtInt(hits, 'pt')} toques em ${d}s`,
    tryAgain: 'Tentar de novo',
    ranks: { insane: 'Insano', pro: 'Pro', fast: 'Rápido', average: 'Médio', slow: 'Lento' },
  },
}

// ---------------------------------------------------------------------------
// Public accessors
// ---------------------------------------------------------------------------

export const cpsStrings = (lang: Lang) => pick(CPS, lang)
export const reactionStrings = (lang: Lang) => pick(REACTION, lang)
export const aimStrings = (lang: Lang) => pick(AIM, lang)
export const typingStrings = (lang: Lang) => pick(TYPING, lang)
export const spacebarStrings = (lang: Lang) => pick(SPACEBAR, lang)
