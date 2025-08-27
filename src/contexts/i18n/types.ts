export interface I18nProviderProps {
    children?: React.ReactNode;
}

export interface ContextProps {
    currentLang: string;
    changeLang: (language: string) => void;
}