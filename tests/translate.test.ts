import { translate } from '../src'
import { enTranslation } from './fixtures/enTranslation'
import { csTranslation } from './fixtures/csTranslation'
import { TranslationEnum } from './fixtures/TranslationEnum'
import { describe, expect, it } from 'vitest'

const translations = {
  en: enTranslation,
  cs: csTranslation
}

const t = (key: TranslationEnum, params: string[], language: string) => {
  return translate(key, params, language, translations)
}

describe('translate test', () => {
  it('distinguishes an empty translation from a missing key', () => {
    const table = { cs: { Suffix: '' } }

    expect(translate('Suffix', [], 'cs', table)).toBe('')
    expect(() => translate('Missing', [], 'cs', table)).toThrow("Missing translations for key 'Missing'")
  })

  it('ignores parameters when the selected translation is empty', () => {
    const greetings = {
      en: { Welcome: 'Hello, {?}!' },
      cs: { Welcome: '' }
    }

    expect(translate('Welcome', ['Petr'], 'en', greetings)).toBe('Hello, Petr!')
    expect(translate('Welcome', ['Petr'], 'cs', greetings)).toBe('')
  })

  it('rejects extra parameters for non-empty translations without placeholders', () => {
    expect(() => t(TranslationEnum.Cat, ['extra'], 'en')).toThrow("Bad number of params for message 'cat'")
  })

  it('should success with basic example with animals', () => {
    const translationKey = TranslationEnum.Dog
    const translationParams = ['Dr.', 'Jack']
    const language = 'en'

    const result = t(translationKey, translationParams, language)
    expect(result).toBe('dog Dr. Jack')
  })

  it('should throw error with bad number od parameters', () => {
    const translationKey = TranslationEnum.Dog
    const translationParams = ['Dr.']
    const language = 'en'

    const toThrow = () => {
      t(translationKey, translationParams, language)
    }
    expect(toThrow).toThrow(`Bad number of params for message 'dog {?} {?}'`)
  })

  it('should success with hard space', () => {
    const translationKey = TranslationEnum.Wolf
    const translationParams = ['Snowy']
    const language = 'en'

    const result = t(translationKey, translationParams, language)
    expect(result).toBe('wolf Snowy')
  })
})
