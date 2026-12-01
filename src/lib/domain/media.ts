export const mediaKeys=["hero","paneer","chicken","dessert","interior"] as const;
export type MediaKey=typeof mediaKeys[number];
export function safeMediaKey(value:string,fallback:MediaKey):MediaKey{return mediaKeys.includes(value as MediaKey)?value as MediaKey:fallback}
