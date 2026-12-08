export type StaticData = string | NodeJS.ArrayBufferView;

export interface IOWriter {
  read: (filename: string) => Promise<StaticData | undefined>;

  write: (filename: string, data: StaticData) => Promise<string>;
}
