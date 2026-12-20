const citrusCategories: Category[] = ['music', 'pop', 'cinema', 'sport', 'tech', 'curious']
const citrusTopic = (category: Category) => '#citrus/topic/' + category
const citrusTimeline = [
  ['14:40', 'citrus-10'], ['14:15', 'citrus-11'], ['13:45', 'citrus-12'],
  ['13:10', 'citrus-14'], ['12:35', 'citrus-16']
] as const
const citrusFeatures = [
  ['მუსიკა და პოპკულტურა', ['citrus-1', 'citrus-16', 'citrus-4'], 'music'],
  ['კინო და ტექნოლოგიები', ['citrus-12', 'citrus-14', 'citrus-9'], 'cinema'],
  ['სპორტი და საინტერესო ამბები', ['citrus-10', 'citrus-11', 'citrus-15'], 'sport']
] as const satisfies readonly (readonly [string, readonly string[], Category])[]

function citrusTopics() {
  const route = currentRoute()
  return `<nav class="citrus-topics" aria-label="ციტრუსის თემები"><div class="shell">
    ${citrusCategories.map(category => `<a href="${citrusTopic(category)}"${route.second === 'topic' && route.third === category ? ' aria-current="page"' : ''}>${categories[category]}</a>`).join('')}
  </div></nav>`
}
function citrusDock() {
  return `<aside class="citrus-dock" aria-label="ციტრუსი FM 97.3 ონლაინ"><div class="shell">${player('citrus')}</div></aside>`
}
function citrusAd(compact = false) {
  return `<aside class="citrus-ad${compact ? ' citrus-ad-compact' : ''}" aria-label="სადემონსტრაციო რეკლამა">
    <div><span class="citrus-ad-label">რეკლამა · დემო</span><h2>${compact ? 'შენი ბრენდი ციტრუსზე' : 'რეკლამა შავი ზღვისპირეთში'}</h2>${compact ? '' : '<p>FM აუდიორგოლი, ვებბანერი ან გადაცემის სპონსორობა. დაგეგმე კამპანია ბათუმისა და სანაპიროს აუდიტორიისთვის.</p>'}</div>
    <a class="button button-outline" href="#citrus/advertise">ფორმატების ნახვა ${icon('diagonal', 15)}</a>
  </aside>`
}
function citrusLatest(cards: Map<string, Article>) {
  return `<section class="citrus-latest" id="latest" aria-labelledby="citrus-latest-title">
    <div class="citrus-latest-head"><h2 id="citrus-latest-title">უახლესი</h2><span>სადემონსტრაციო ლენტი</span></div>
    <ol>${citrusTimeline.map(([time, id]) => {
      const card = cards.get(id)
      return card ? `<li><a href="${articleHref(card)}"><span class="citrus-item-meta"><time datetime="${time}">${time}</time><span>${categories[card.category]}</span></span><strong>${escapeHtml(card.title)}</strong></a></li>` : ''
    }).join('')}</ol>
    <a class="text-link" href="#citrus/news">მასალების ძიება ${icon('arrows', 15)}</a>
  </section>`
}
function citrusCover(article: Article, lead = false) {
  return `<a class="citrus-cover${lead ? ' citrus-cover-lead' : ''}" href="${articleHref(article)}">
    <img src="${image(article.image)}" alt="" ${lead ? 'fetchpriority="high"' : 'loading="eager"'} width="620" height="410">
    <span class="citrus-cover-copy"><span class="citrus-cover-tag">${categories[article.category]}</span><strong>${escapeHtml(article.title)}</strong></span>
  </a>`
}
function citrusShelf(title: string, cards: Article[], category: Category) {
  if (!cards.length) return ''
  return `<section class="citrus-shelf">
    <div class="section-title"><h2>${title}</h2><a class="text-link" href="${citrusTopic(category)}">თემის ნახვა ${icon('arrows', 15)}</a></div>
    <div class="story-grid">${cards.map(storyCard).join('')}</div>
  </section>`
}
function citrusHome() {
  const articles = articlesFor('citrus')
  const cards = new Map(articles.map(card => [card.id, card]))
  const featured = ['citrus-7', 'citrus-8', 'citrus-9'].flatMap(id => cards.get(id) ?? [])
  const lead = featured[0] ?? articles[0]
  return `${publicHeader('citrus')}<main id="main" class="citrus-portal">
    <section class="shell citrus-front" aria-labelledby="citrus-front-title">
      <div class="citrus-coverage"><strong>${citrusRegion}</strong><p>${citrusCities}</p></div>
      <div class="citrus-front-head"><h1 id="citrus-front-title">მთავარი ამბები</h1><span class="citrus-demo">სადემონსტრაციო კონტენტი</span></div>
      <div class="citrus-front-grid">
        ${lead ? citrusCover(lead, true) : '<p class="empty">გამოქვეყნებული მასალები ჯერ არ არის.</p>'}
        <div class="citrus-secondary">${featured.slice(1).map(article => citrusCover(article)).join('')}</div>
        ${citrusLatest(cards)}
      </div>
    </section>
    <div class="shell citrus-commercial">${citrusAd()}</div>
    <div class="shell citrus-discover-grid">
      <section id="engagement" class="citrus-participate" aria-label="ქვიზები და გამოკითხვა">${citrusParticipation()}</section>
      <section id="popular" class="citrus-popular" aria-label="პოპულარული მასალები">${popularSection('citrus', 4)}</section>
    </div>
    <div class="shell citrus-body-flow">
      ${citrusFeatures.map(([title, ids, category]) => citrusShelf(title, ids.flatMap(id => cards.get(id) ?? []), category)).join('')}
      <section id="news" class="citrus-archive"><div class="section-title"><h2>მასალების ძიება</h2><span class="section-note">ციტრუსის სადემონსტრაციო არქივი</span></div>${discovery('citrus')}</section>
    </div>
    ${broadcasting('citrus')}
  </main>${bottom('citrus')}${citrusDock()}`
}
function citrusParticipation() {
  return `<div class="section-title"><h2>ქვიზები და გამოკითხვა</h2><span class="section-note">სადემონსტრაციო კონტენტი</span></div>
    ${citrusQuizGallery()}${engagementPoll('citrus')}`
}
function citrusTopicPage(category: string) {
  const valid = citrusCategories.includes(category as Category)
  const cards = articlesFor('citrus').filter(article => article.category === category)
  return `${publicHeader('citrus')}<main id="main" class="shell citrus-topic-page">
    <a class="text-link" href="#citrus">${icon('back', 15)} მთავარ გვერდზე</a>
    <div class="citrus-front-head"><h1>${valid ? categories[category as Category] : 'თემა ვერ მოიძებნა'}</h1><span class="citrus-demo">სადემონსტრაციო კონტენტი</span></div>
    ${valid && cards.length ? `<div class="story-grid">${cards.map(storyCard).join('')}</div>` : '<p class="empty">ამ თემაზე მასალები ჯერ არ არის.</p>'}
    ${citrusAd(true)}
  </main>${bottom('citrus')}${citrusDock()}`
}
const relatedGroups: Category[][] = [['music', 'pop', 'culture'], ['cinema', 'tech'], ['sport', 'curious', 'fun']]
function citrusRelated(article: Article) {
  const related = relatedGroups.find(group => group.includes(article.category))
  const score = (card: Article) => card.category === article.category ? 2 : related?.includes(card.category) ? 1 : 0
  const cards = articlesFor('citrus').filter(card => card.id !== article.id).sort((a, b) => score(b) - score(a)).slice(0, 3)
  if (!cards.length) return ''
  return `<section class="citrus-related" aria-labelledby="citrus-related-title"><div class="section-title"><h2 id="citrus-related-title">დაკავშირებული მასალები</h2><span class="section-note">სადემონსტრაციო მასალები</span></div>
    <div class="story-grid">${cards.map(storyCard).join('')}</div></section>`
}
