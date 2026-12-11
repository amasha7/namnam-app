export const storyCategories = {
  all: ['كل الحكايات','All stories'],
  fables: ['حكايات زمان','Classic tales'],
  feelings: ['مشاعري وأصدقائي','Feelings and friends'],
  daily: ['حكايات من حياتي','Everyday stories'],
  nature: ['حكايات الطبيعة','Nature stories'],
  clever: ['حكايات الأذكياء','Clever ideas'],
};
export function normalizeStorySearch(text) {
  return String(text || '').normalize('NFKC').replace(/[\u064b-\u065f\u0670\u0640]/g,'').toLocaleLowerCase().trim();
}
export function filterStories(stories, metadata, {category='all', query='', language='ar'}={}) {
  const term=normalizeStorySearch(query);
  return stories.filter(s => (category==='all' || (metadata[s.id]||[]).includes(category)) &&
    (!term || normalizeStorySearch(s.title[language]).includes(term)));
}
