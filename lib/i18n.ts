import i18next from "i18next";
import resourcesToBackend from "i18next-resources-to-backend";
import { LANGUAGES, FALLBACK_LANG, DEFAULT_NS } from "./i18n-config";

const isServer = typeof window === "undefined";

const i18n = i18next.createInstance();

if (!isServer) {
    const { initReactI18next } = require("react-i18next");
    const LanguageDetector = require("i18next-browser-languagedetector").default;

    i18n.use(initReactI18next).use(LanguageDetector);
}

i18n.use(
    resourcesToBackend(
        (language: string, namespace: string) =>
            import(`../locales/${language}/${namespace}.json`)
    )
);

i18n.init({
    supportedLngs: LANGUAGES,
    fallbackLng: FALLBACK_LANG,

    lng: isServer ? FALLBACK_LANG : undefined,

    fallbackNS: DEFAULT_NS,
    defaultNS: DEFAULT_NS,
    contextSeparator: ".",
    returnObjects: true,

    detection: !isServer ? {
            order: ["path", "htmlTag", "cookie", "navigator"],
        } : undefined,

    preload: isServer ? [...LANGUAGES] : [],
});

export default i18n;