export const paragraphs = (text: string): string[] =>
    text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
