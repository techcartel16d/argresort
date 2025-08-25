const decodeHTMLEntities = (text) => {
  if (!text) return '';
  return text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ');
};

// Convert HTML to clean, structured plain text
const htmlToPlainText = (html) => {
  if (!html) return '';

  // Step 1: Decode HTML entities
  let decoded = decodeHTMLEntities(html);

  // Step 2: Add formatting for specific tags
  decoded = decoded.replace(/<br\s*\/?>/gi, '\n');
  decoded = decoded.replace(/<\/div>/gi, '\n');
  decoded = decoded.replace(/<li>/gi, '• ');
  decoded = decoded.replace(/<\/ul>/gi, '\n');
  decoded = decoded.replace(/<\/h[1-6]>/gi, '\n');
  decoded = decoded.replace(/<h[1-6][^>]*>/gi, '\n\n'); // Headings start with extra space

  // Step 3: Remove remaining HTML tags
  decoded = decoded.replace(/<\/?[^>]+(>|$)/g, '');

  // Step 4: Remove extra spaces/newlines
  decoded = decoded.replace(/\n\s*\n\s*\n+/g, '\n\n'); // Max 2 newlines
  decoded = decoded.replace(/[ \t]+/g, ' '); // Multiple spaces to single
  decoded = decoded.replace(/^\s+|\s+$/g, ''); // Trim start/end spaces

  return decoded.trim();
};

export default htmlToPlainText