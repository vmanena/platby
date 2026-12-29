import MarkdownIt from 'markdown-it';
import template from '../template.html?raw';

const files = import.meta.glob('../../obsah/*.md', { query: '?raw', import: 'default', eager: true });
const md = new MarkdownIt();
export function GET() {
  const sections = new Map();
  for (const [path, source] of Object.entries(files)) {
    const name = path.split('/').pop().slice(0, -3);
    sections.set(name, source.trim().split(/\r?\n\s*\r?\n/));
  }
  const html = template.replace(/\{\{([\w-]+):(\d+)\}\}/g, (_, name, index) => {
    const blocks = sections.get(name);
    if (!blocks || !blocks.length) throw Error('Chybí text v ' + name + '.md na pozici ' + index);
    return md.renderInline(blocks.shift()).replaceAll('<br>\n', '<br>').replaceAll('\u00a0', '&nbsp;');
  });
  for (const [name, blocks] of sections) {
    if (blocks.length) throw Error('Přebývající odstavce v ' + name + '.md');
  }
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
