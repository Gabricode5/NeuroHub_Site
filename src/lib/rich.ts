// **gras** → <strong>, *italique* → <em>. Le reste est échappé.
const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Espace insécable avant : ; ? ! » et après «, pour ne pas renvoyer la ponctuation à la ligne.
const frenchSpaces = (text: string) =>
  text.replace(/ ([:;?!»])/g, ' $1').replace(/« /g, '« ');

export const rich = (text: string) =>
  escapeHtml(frenchSpaces(text))
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>');
