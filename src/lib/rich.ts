// Mise en forme minimale des textes éditoriaux de data/content.ts :
// **gras** → <strong>, *italique* → <em>. Le reste est échappé (pas de HTML brut).
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Typographie française : espace insécable avant : ; ? ! » et après «, pour que la
// ponctuation ne se retrouve jamais seule en début de ligne. Les textes de content.ts
// contiennent déjà ces espaces insécables ; ceci couvre les textes ajoutés plus tard.
const frenchSpaces = (text: string) =>
  text.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

export const rich = (text: string) =>
  escapeHtml(frenchSpaces(text))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
