export type { BlogTable, BlogSubSection, BlogSection, BlogFaq, BlogPost } from './types'

import averageReactionTimeByAge from './average-reaction-time-by-age'
import whatIsAGoodWpm from './what-is-a-good-wpm'
import howToJitterClick from './how-to-jitter-click'
import reactionTimeStatistics from './reaction-time-statistics'
import averageTypingSpeedByAge from './average-typing-speed-by-age'
import howToButterflyClick from './how-to-butterfly-click'
import howToDragClick from './how-to-drag-click'
import whatIsAGoodReactionTime from './what-is-a-good-reaction-time'
import chimpTestAverageScore from './chimp-test-average-score'
import howToImproveReactionTime from './how-to-improve-reaction-time'
import colorBlindTest from './color-blind-test'
import enchromaColorBlindTest from './enchroma-color-blind-test'
import reverseColorBlindTest from './reverse-color-blind-test'
import colorBlindTestForKids from './color-blind-test-for-kids'
import colorBlindTestMilitaryPilots from './color-blind-test-military-pilots'
import redGreenColorBlindTest from './red-green-color-blind-test'
import hearingAgeTest from './hearing-age-test'
import normalHearingRangeByAge from './normal-hearing-range-by-age'
import hearingFrequencyByAge from './hearing-frequency-by-age'
import doesAimTrainingWork from './does-aim-training-work'
import howLongToAimTrain from './how-long-to-aim-train'
import whatAimTrainerDoProsUse from './what-aim-trainer-do-pros-use'
import isAimTrainingWorthIt from './is-aim-training-worth-it'
import whatIsAGoodCpsScore from './what-is-a-good-cps-score'
import highestCpsEverRecorded from './highest-cps-ever-recorded'
import howToIncreaseCps from './how-to-increase-cps'
import jitterVsButterflyVsDragClick from './jitter-vs-butterfly-vs-drag-click'
import cpsScoreByAge from './cps-score-by-age'
import averageTypingSpeed from './average-typing-speed'
import is52WpmGood from './is-52-wpm-good'
import fastestTypingSpeedEverRecorded from './fastest-typing-speed-ever-recorded'
import simpleVsChoiceReactionTime from './simple-vs-choice-reaction-time'
import howToImproveReadingSpeed from './how-to-improve-reading-speed'
import averageReadingSpeed from './average-reading-speed'
import mentalAgeTest from './mental-age-test'
import whatIsAGoodApm from './what-is-a-good-apm'
import digitSpanTest from './digit-span-test'
import sequenceMemoryTest from './sequence-memory-test'
import verbalMemoryTest from './verbal-memory-test'

import type { BlogPost } from './types'

export const BLOG_POSTS: BlogPost[] = [
  averageReactionTimeByAge,
  whatIsAGoodWpm,
  howToJitterClick,
  reactionTimeStatistics,
  averageTypingSpeedByAge,
  howToButterflyClick,
  howToDragClick,
  whatIsAGoodReactionTime,
  chimpTestAverageScore,
  howToImproveReactionTime,
  colorBlindTest,
  enchromaColorBlindTest,
  reverseColorBlindTest,
  colorBlindTestForKids,
  colorBlindTestMilitaryPilots,
  redGreenColorBlindTest,
  hearingAgeTest,
  normalHearingRangeByAge,
  hearingFrequencyByAge,
  doesAimTrainingWork,
  howLongToAimTrain,
  whatAimTrainerDoProsUse,
  isAimTrainingWorthIt,
  whatIsAGoodCpsScore,
  highestCpsEverRecorded,
  howToIncreaseCps,
  jitterVsButterflyVsDragClick,
  cpsScoreByAge,
  averageTypingSpeed,
  is52WpmGood,
  fastestTypingSpeedEverRecorded,
  simpleVsChoiceReactionTime,
  howToImproveReadingSpeed,
  averageReadingSpeed,
  mentalAgeTest,
  whatIsAGoodApm,
  digitSpanTest,
  sequenceMemoryTest,
  verbalMemoryTest,
]

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug)
}
