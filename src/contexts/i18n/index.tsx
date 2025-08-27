import { createContext, useContext } from "react";
import i18n from 'i18next'
import { I18nextProvider } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next, useTranslation } from 'react-i18next'

import { ContextProps, I18nProviderProps } from './types'

// Configuração i18n
const i18nConfig = {
    // fallbackLng: 'en',  // fallbackLng é o idioma padrão caso o browser não consiga
}

i18n
    .use(LanguageDetector) // Usa o detector de idioma do seu browser
    .use(initReactI18next) // Usa o pacote do i18n específico para React
    .init(i18nConfig) // Usa nossas configurações

const I18nContext = createContext<ContextProps>({} as ContextProps);

export const I18nProvider = ({ children }: I18nProviderProps) => {
    const { i18n: i18nInstance } = useTranslation();

    const changeLang = (language: string) => {
        i18n.changeLanguage(language);
    }

    return (
        <I18nContext.Provider value={{
            currentLang: i18nInstance.language,
            changeLang
        }} >
            <I18nextProvider i18n={i18n}>
                {children}
            </I18nextProvider>
        </I18nContext.Provider>
    )
}

export const i18nControl = () => {
    const i18nContext = useContext(I18nContext);

    return i18nContext;
}


