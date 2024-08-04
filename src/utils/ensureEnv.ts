export const ensureEnv = (variable: string | undefined, name: string) => {
  if (typeof variable === 'undefined') {
    throw Error(`Missing required ENV variable ${name}`);
  }

  return variable;
};
