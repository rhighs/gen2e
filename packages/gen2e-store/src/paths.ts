let configuredBasePath: string | undefined;

export const setStaticBasePath = (value?: string): void => {
  configuredBasePath = value;
};

export const staticBasePath = (): string =>
  configuredBasePath ?? process.env.GEN2E_STATIC_PATH ?? ".static";
