import fs from 'fs';
const html = fs.readFileSync('guide.html', 'utf-8');
const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
if (mainMatch) {
  const text = mainMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  console.log(text.substring(3000, 6000));
}
