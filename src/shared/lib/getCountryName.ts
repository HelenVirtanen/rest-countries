export const getCountryName = (country: any, language: string): string => {
  if (language === 'ru') {
    return country.translations?.rus?.official || country.name?.official || country.name?.common;
  }
  return country.name?.official || country.name?.common;
};
