const TEXT_DOT = /\s*[·•]\s*/;

export const splitOnTextDots = (text: string): readonly string[] => text.split(TEXT_DOT).filter((part) => part.length > 0);
