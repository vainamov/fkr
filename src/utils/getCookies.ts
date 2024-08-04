export const getCookies = () => {
  return document.cookie.split(';').reduce((cookies, current) => {
    const [key, value] = current.trim().split('=');

    return {
      ...cookies,
      [key]: value,
    };
  }, {} as Record<string, string>);
};
