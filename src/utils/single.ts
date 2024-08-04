export const single = <T>(arg: T | T[]): T | undefined => {
  if (Array.isArray(arg)) {
    return arg.at(0);
  }

  return arg;
};
