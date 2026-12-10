export const SITE_ORIGIN = "https://werbsolutions.com";

export function getLocalizedAlternates(pathname: string) {
  const canonical = `${SITE_ORIGIN}${pathname}`;
  const localizedUrl = (locale: string) =>
    locale === "en" ? canonical : `${canonical}?lang=${locale}`;

  return {
    canonical,
    languages: {
      "en-US": localizedUrl("en"),
      "es-US": localizedUrl("es"),
      "zh-Hans-US": localizedUrl("zh"),
      ru: localizedUrl("ru"),
      "x-default": canonical,
    },
  };
}
