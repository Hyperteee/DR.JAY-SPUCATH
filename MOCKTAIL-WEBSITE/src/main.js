import './style.css'
import './brand.css'
import './recipe-details.css'
import './glass-panels.css'
import './motion.css'
import './theme.css'
import { initThemeToggle } from './theme.js'
import recipeData from './recipes.json'
import { recipeImages } from './recipe-images.js'

const baseUrl = import.meta.env.BASE_URL

const recipeTitles = [
  'Love Mocktail - Perfect Drink Recipe for a Date', 'Non Alcoholic Chocolate Martini Mocktail', 'Pomegranate Mocktail - Flavorful and Healthy', 'Ginger Ale Mimosa Mocktail', 'Amazing Non Alcoholic Peach Bellini Mocktail', 'Pineapple Juice Mocktail Margarita', 'Ginger Beer Mocktail Recipe', 'Frozen Virgin Margarita Recipe', 'Holiday Mocktail Recipes', 'Blueberry Lime Mocktail', 'Refreshing Paloma Mocktail Recipe to Brighten Your Day', 'Malibu Barbie Drink', 'Blood Orange Mocktail', "Let’s Make Passion Fruit Mojito Mocktail", 'Non Alcoholic Negroni Mocktail Recipe', 'Pumpkin Pie Martini Mocktail', 'Tasty Blueberry Beer Float', 'Raspberry Virgin Mojito Mocktail', 'Chocolate Mocktail - Easy Recipe', 'Virgin French 76 Mocktail', 'Refreshing Spritz Mocktail', 'Classic Mojito Mocktail Recipe: Easy and Refreshing', 'How to Make Easy Summer Sunrise Mocktail at Home?', 'Red Bull Mocktail Recipe', 'Best Easy Strawberry Daiquiri Mocktail', 'The Best Virgin Pina Colada Recipe Ever', 'Johnny Vegas Drink Recipe', 'Watermelon Margarita Mocktail', 'Blue Mocktail: Beautiful, Easy, and Refreshing', 'How To Make Matcha Mojito Mocktail in Only 10 Minutes', 'Green Cucumber Mocktail', 'Watermelon Mint Mocktail Recipe', 'Non Alcoholic Apple Pie Punch', 'Gingerbread Mocktail Martini', 'Espresso Martini Mocktail Recipe', '«Black Mocktail» - Signature Collection', 'Virgin Miami Vice Drink Mocktail', 'Virgin French 75 Drink Recipe', 'Easy Non Alcoholic Mimosa Mocktail', 'Monaco Drink Mocktail - Non Alcoholic Recipe',
  'Non Alcoholic Long Island Iced Tea Recipe', 'Billionaire’s Mocktail - The World’s Most Expensive Mocktail', 'Strawberry Cucumber Limeade Mocktail', '«Virgin in The City» Mocktail – Signature Collection', 'Blue Long Island Mocktail Recipe', 'Cranberry Orange Mocktail', 'Frozen Mango Margarita Mocktail', 'Best Virgin Margarita Mocktail Recipe', 'Hurricane Drink - Fruity Mocktail Recipe', 'Roy Rogers Drink Recipe', 'Orange Creamsicle Shirley Temple Drink', 'Coquito Mocktail Recipe', 'Pimm’s Cup Mocktail', 'Virgin Vegas Bomb Shot Recipe', 'Best Mocktail Recipes for Kids', 'Mai Tai Mocktail Recipe', 'Blue Hawaiian Drink Recipe', 'Strawberry Basil Mocktail', 'Homemade Ginger Strawberry Lemonade', 'Non Alcoholic Eggnog Mocktail Recipe', 'Virgin Sidecar Mocktail Recipe', 'Virgin Manhattan Mocktail Recipe', 'Virgin Mint Julep Mocktail', 'Best Simple Mocktail Recipes', 'Sex on the Beach (Virgin) Recipe', 'Virgin Molotov Cocktail Drink', 'The Star’s Mocktail - The World’s Most Exclusive Mocktail', 'Fizzy Cherry Mocktail Recipe', 'Refreshing Hibiscus Mocktail Recipe', 'Cranberry Basil Sangria Mocktail', 'Virgin Vesper Drink Recipe', 'Ipanema Drink Recipe', 'Mocktail Bar Guide: All You Need to Know', 'Non-Alcoholic Cucumber Gimlet Mocktail', 'Virgin Tom Collins Mocktail', 'Cosmocktailian Mocktail - Signature Collection', 'Colorful Mocktails and Drinks', '«New Fashioned» Drink – Signature Collection', '«Hangoverfree» Mocktail - Signature Collection', 'Amazonia Mocktail',
  '«Clean Mary» Mocktail - Signature Collection', 'Non Alcoholic Pink Whitney Drink to Make at Home', '«Rooftop Illusion» Mocktail - Signature Collection', 'Virgin Blood Orange Spritzer Recipe', 'Non Alcoholic Honeydew Margarita Mocktail', 'Sweet Basil Cafe Mocktail', 'Spicy Honey Limeade'
]
const recipes = recipeTitles.filter(name => recipeData[name])
const esc = (s) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const category = (name) => /mojito|mint|cucumber|basil|matcha|herb/i.test(name) ? 'Botanical' : /chocolate|martini|coffee|espresso|eggnog|coquito|pina colada/i.test(name) ? 'Creamy' : /spritz|mimosa|beer|fizz|soda|ginger ale/i.test(name) ? 'Sparkling' : /margarita|lime|lemon|paloma|orange|citrus|grapefruit/i.test(name) ? 'Citrus' : 'Fruit-forward'
const seasonFor = (name) => {
  const text = `${name} ${(recipeData[name]?.ingredients || []).join(' ')}`.toLowerCase()
  if (/eggnog|gingerbread|cranberr|holiday|christmas|winter|hot chocolate|chocolate|cocoa|espresso|coffee|cinnamon|clove|nutmeg/.test(text)) return 'Winter'
  if (/pumpkin|apple|maple|fig|chai|caramel|blackberr|plum|rosemary|sage|pomegranate|negroni|old fashioned|new fashioned|pear|spiced|brown sugar/.test(text)) return 'Autumn'
  if (/elderflower|lavender|hibiscus|cucumber|basil|matcha|rhubarb|floral|garden|green cucumber/.test(text)) return 'Spring'
  return 'Summer'
}
const seasonLabel = (season) => ({
  Spring: 'Spring · ฤดูใบไม้ผลิ',
  Summer: 'Summer · ฤดูร้อน',
  Autumn: 'Autumn · ฤดูใบไม้ร่วง',
  Winter: 'Winter · ฤดูหนาว'
}[season])
const seasonDescriptions = {
  Spring: 'Fresh herbs, floral notes and bright citrus for lighter days.',
  Summer: 'Juicy fruit, cool refreshers and sparkling pours for sunny afternoons.',
  Autumn: 'Deep fruit, warming spice and mellow flavours for crisp evenings.',
  Winter: 'Cosy citrus, cranberry and spice for slow nights and celebrations.'
}
const prepLabel = (value) => { const mins = String(value || '').match(/PT(\d+)M/i); return mins ? `${mins[1]} min prep` : '' }
const servingsLabel = (value) => { const match = String(value || '').match(/\d+/); return match ? `${match[0]} servings` : '' }
const flavorNotes = (name) => {
  const text = `${name} ${(recipeData[name]?.ingredients || []).join(' ')}`.toLowerCase()
  const notes = []
  const add = (condition, note) => { if (condition && notes.length < 3) notes.push(note) }
  add(/lime|lemon|grapefruit|orange|yuzu|citrus/.test(text), 'เปรี้ยวสดชื่น')
  add(/strawberr|raspberr|blueberr|blackberr|cranberr|pomegranate|cherr|berry/.test(text), 'หวานอมเปรี้ยวจากเบอร์รี')
  add(/peach|mango|pineapple|passion fruit|watermelon|melon|coconut|guava|papaya|banana/.test(text), 'หวานฉ่ำแนวทรอปิคอล')
  add(/mint|basil|rosemary|sage|cucumber|lavender|hibiscus|matcha|elderflower/.test(text), 'หอมสมุนไพรและพืชสด')
  add(/ginger|cinnamon|clove|nutmeg|jalapeno|chili|pepper|spicy/.test(text), 'มีเครื่องเทศอุ่น ๆ')
  add(/cream|milk|coconut milk|chocolate|cocoa|espresso|coffee|vanilla/.test(text), 'นุ่มละมุน มีความครีมมี่')
  add(/club soda|sparkling|seltzer|ginger ale|ginger beer|tonic|carbonated/.test(text), 'ซ่า เบาดื่มง่าย')
  add(/bitters|aperitif|grapefruit|tea|coffee|cocoa/.test(text), 'ขมนิด ๆ ช่วยตัดหวาน')
  add(/syrup|sugar|honey|agave|nectar|juice|cider/.test(text), 'หวานกลมกล่อม')
  if (!notes.length) notes.push('รสผลไม้หวานสดชื่น')
  if (notes.length === 1) notes.push('ดื่มง่าย รสละมุน')
  return notes.slice(0, 3)
}
const photoFor = (name) => recipeImages[name] || ''
const recipeDetails = recipeData

document.querySelector('#app').innerHTML = `
  <header class="nav glass">
    <a class="brand" href="#top" aria-label="DR.JAY SPUCATH home"><span class="brand-mark">D</span><span>DR.JAY SPUCATH<small>ZERO-PROOF CLUB</small></span></a>
    <nav><a href="#collection">The collection</a><a href="${baseUrl}community.html">Community</a><a href="#ritual">Our ritual</a><a href="#about">About</a></nav>
    <div class="nav-actions"><button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode"><span class="theme-toggle-icon" aria-hidden="true">☾</span></button><a class="nav-cta" href="#collection">Explore recipes <span>↗</span></a></div>
  </header>
  <main id="top">
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow"><i></i> A little more present</span>
        <h1>Good nights.<br><em>Clear mornings.</em></h1>
        <p>A collection of beautiful drinks for the moments you want to remember. All the ritual, all the sparkle, none of the alcohol.</p>
        <a class="button dark" href="#collection">Find your pour <span>↓</span></a>
        <div class="hero-note"><span class="avatars">✳︎ ✿ ◌</span><span>Made for every kind of gathering</span></div>
      </div>
      <div class="hero-art"><div class="halo"></div><div class="hero-image"></div><div class="float-card glass"><span class="mini-icon">✳</span><span><b>Tonight, made lighter</b><small>Zero-proof, full of feeling</small></span><span class="sparkle">✦</span></div><span class="vertical-note">THE ART OF THE ALCOHOL-FREE POUR · EST. ALWAYS</span></div>
      <span class="hero-index">01 <i></i> 03</span>
    </section>
    <section class="ticker" aria-label="Our promise"><div>ZERO PROOF <b>✳</b> FULL OF FLAVOUR <b>✳</b> ALWAYS ROOM FOR ONE MORE <b>✳</b> ZERO PROOF <b>✳</b> FULL OF FLAVOUR <b>✳</b> ALWAYS ROOM FOR ONE MORE <b>✳</b></div></section>
    <section id="collection" class="collection">
      <div class="section-heading"><div><span class="eyebrow">THE DR.JAY SPUCATH INDEX · ${recipes.length} RECIPES</span><h2>Something lovely<br><em>is always pouring.</em></h2></div><p>Find a seasonal favourite, then mix it up at home with the full recipe.</p></div>
      <div class="season-panel glass"><span class="eyebrow">POURS FOR EVERY SEASON</span><div class="season-tabs" role="group" aria-label="Filter by season"><button class="season-tab active" data-season="All">All seasons</button><button class="season-tab" data-season="Spring"><span>✿</span> Spring</button><button class="season-tab" data-season="Summer"><span>☼</span> Summer</button><button class="season-tab" data-season="Autumn"><span>❧</span> Autumn</button><button class="season-tab" data-season="Winter"><span>❄</span> Winter</button></div><p id="season-caption">Explore every zero-proof recipe in the collection.</p></div>
      <div class="toolbar glass"><label class="search"><span>⌕</span><input id="search" type="search" placeholder="Search a drink, fruit, or feeling…" aria-label="Search mocktail recipes"></label><div class="filters" role="group" aria-label="Filter recipes"><button class="filter active" data-filter="All">All flavours</button><button class="filter" data-filter="Fruit-forward">Fruit</button><button class="filter" data-filter="Citrus">Citrus</button><button class="filter" data-filter="Botanical">Botanical</button><button class="filter" data-filter="Sparkling">Sparkling</button><button class="filter" data-filter="Creamy">Creamy</button></div></div>
      <div class="featured-heading"><div><span class="eyebrow" id="popular-eyebrow">POPULAR PICKS · ALL SEASONS</span><h3 id="popular-title">Top 3 mocktails</h3></div><span>Ranked favourites</span></div>
      <div class="featured-grid" id="featured"></div>
      <div class="catalog-head"><div><span class="eyebrow">THE COMPLETE RECIPE INDEX</span><h3>Every pour, in one place</h3></div><span id="count" class="count">${recipes.length} recipes</span></div>
      <div class="recipe-grid" id="recipes"></div>
      <p class="source-note">Recipe titles are indexed from Mocktail.net’s Mocktails collection. Recipe details are shown here at DR.JAY SPUCATH.</p>
    </section>
    <section class="ritual" id="ritual"><div class="ritual-image"></div><div class="ritual-copy"><span class="eyebrow">A SMALL, LOVELY RITUAL</span><h2>Make room<br>for the <em>moment.</em></h2><p>Choose something fresh. Find a glass you love. Add ice, a little garnish, and the people you want to be with. That's the whole recipe.</p><a href="#collection" class="text-link">Find your next favourite <span>↗</span></a></div></section>
    <section class="about" id="about"><span class="eyebrow">A NOTE FROM DR.JAY SPUCATH</span><h2>Here’s to being <em>here.</em></h2><p>We believe the best drink is the one that lets you stay close to the moment. So we gathered a world of alcohol-free recipes—fruity, herbal, fizzy, familiar, surprising—and made them easy to find.</p><span class="signature">Pour slowly, live fully. <b>✳</b></span></section>
  </main>
  <footer><a class="brand" href="#top"><span class="brand-mark">D</span><span>DR.JAY SPUCATH<small>ZERO-PROOF CLUB</small></span></a><span>Made for the moments that matter.</span><span>Zero-proof recipe collection</span></footer>
      <dialog id="recipe-dialog" class="recipe-dialog"><button class="close" aria-label="Close dialog">×</button><div class="recipe-cover"><img id="dialog-image" alt=""><span class="recipe-cover-wash"></span><span class="recipe-cover-label">DR.JAY SPUCATH · ZERO-PROOF RECIPE</span></div><div class="dialog-content"><div class="dialog-heading"><span class="eyebrow" id="dialog-category"></span><h2 id="dialog-title"></h2><span class="recipe-meta" id="dialog-meta"></span><div class="flavor-box"><span>รสชาติโดยประมาณ</span><p id="dialog-flavor"></p></div></div><section class="recipe-section"><h3>Ingredients</h3><ul id="dialog-ingredients"></ul></section><section class="recipe-section directions-section"><h3>Directions</h3><ol id="dialog-directions"></ol></section></div></dialog>
`

initThemeToggle()

const popularBySeason = {
  All: ['Classic Mojito Mocktail Recipe: Easy and Refreshing', 'Orange Creamsicle Shirley Temple Drink', 'Easy Non Alcoholic Mimosa Mocktail'],
  Spring: ['Non-Alcoholic Cucumber Gimlet Mocktail', 'How To Make Matcha Mojito Mocktail in Only 10 Minutes', 'Green Cucumber Mocktail'],
  Summer: ['Amazing Non Alcoholic Peach Bellini Mocktail', 'Refreshing Paloma Mocktail Recipe to Brighten Your Day', 'How to Make Easy Summer Sunrise Mocktail at Home?'],
  Autumn: ['Pumpkin Pie Martini Mocktail', '«Black Mocktail» - Signature Collection', '«New Fashioned» Drink – Signature Collection'],
  Winter: ['Pumpkin Pie Martini Mocktail', 'Non Alcoholic Eggnog Mocktail Recipe', 'Coquito Mocktail Recipe']
}
const renderFeatured = (season = 'All') => {
  const names = popularBySeason[season] || popularBySeason.All
  document.querySelector('#popular-eyebrow').textContent = season === 'All' ? 'MOST POPULAR · ALL SEASONS' : `SEASONAL FAVOURITES · ${season.toUpperCase()}`
  document.querySelector('#popular-title').textContent = season === 'All' ? 'All-time top 3 mocktails' : `Top 3 ${season} mocktails`
  document.querySelector('#featured').innerHTML = names.map((name, i) => `<button class="feature-card reveal-on-scroll" data-name="${esc(name)}"><img src="${photoFor(name)}" alt="${esc(name)}"/><span class="feature-wash"></span><span class="rank-badge">TOP ${i + 1}</span><span class="feature-meta"><small>${season === 'All' ? 'ALL SEASONS · FAMOUS MOCKTAILS' : `${season.toUpperCase()} · SEASONAL PICK`}</small><b>${esc(name)}</b><i>${flavorNotes(name).join(' · ')}</i></span></button>`).join('')
  document.querySelectorAll('.feature-card').forEach((card, i) => {
    card.style.setProperty('--reveal-delay', `${i * 90}ms`)
    revealObserver?.observe(card)
    if (!revealObserver) card.classList.add('is-visible')
    card.addEventListener('click', () => openRecipe(card.dataset.name))
  })
}

const grid = document.querySelector('#recipes')
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
const revealObserver = 'IntersectionObserver' in window && !prefersReducedMotion
  ? new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible')
      revealObserver.unobserve(entry.target)
    }
  }), { threshold: 0.12, rootMargin: '0px 0px -28px 0px' })
  : null
document.querySelectorAll('.section-heading,.season-panel,.toolbar,.featured-grid,.ritual,.about').forEach((item, index) => {
  item.classList.add('reveal-on-scroll')
  item.style.setProperty('--reveal-delay', `${Math.min(index % 3, 2) * 75}ms`)
  revealObserver?.observe(item)
  if (!revealObserver) item.classList.add('is-visible')
})
renderFeatured('All')
const render = () => {
  const q = document.querySelector('#search').value.trim().toLowerCase()
  const selected = document.querySelector('.filter.active').dataset.filter
  const season = document.querySelector('.season-tab.active').dataset.season
  const results = recipes.filter(name => (selected === 'All' || category(name) === selected) && (season === 'All' || seasonFor(name) === season) && name.toLowerCase().includes(q))
  document.querySelector('#count').textContent = `${results.length} ${results.length === 1 ? 'recipe' : 'recipes'}`
  grid.innerHTML = results.map(name => { const i = recipes.indexOf(name); const cat = category(name); const season = seasonFor(name); return `<article class="recipe-card" tabindex="0" data-name="${esc(name)}"><div class="card-image"><img loading="lazy" src="${photoFor(name)}" alt="${esc(name)}"><span class="tag">${seasonLabel(season)}</span><button class="save" aria-label="Save ${esc(name)}">♡</button></div><div class="card-copy"><small>${cat.toUpperCase()} · ${String(i + 1).padStart(2, '0')}</small><h4>${esc(name)}</h4><p class="card-season">Category · ${seasonLabel(season)}</p><p class="card-flavor">${flavorNotes(name).join(' · ')}</p><span class="card-link">View ingredients & directions <b>↗</b></span></div></article>` }).join('')
  grid.querySelectorAll('.recipe-card').forEach((card, index) => {
    card.classList.add('reveal-on-scroll')
    card.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 55}ms`)
    revealObserver?.observe(card)
    if (!revealObserver) card.classList.add('is-visible')
    card.addEventListener('click', () => openRecipe(card.dataset.name))
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openRecipe(card.dataset.name) })
  })
  grid.querySelectorAll('.save').forEach(btn => btn.addEventListener('click', e => { e.stopPropagation(); btn.classList.toggle('saved'); btn.textContent = btn.classList.contains('saved') ? '♥' : '♡' }))
}
const dialog = document.querySelector('#recipe-dialog')
function openRecipe(name) {
  const data = recipeDetails[name]
  const image = document.querySelector('#dialog-image')
  image.src = photoFor(name)
  image.alt = `${name} mocktail`
  document.querySelector('#dialog-title').textContent = name
  document.querySelector('#dialog-category').textContent = `${category(name)} · ZERO PROOF`
  document.querySelector('#dialog-meta').textContent = [servingsLabel(data?.servings), prepLabel(data?.prep)].filter(Boolean).join(' · ')
  document.querySelector('#dialog-flavor').textContent = flavorNotes(name).join(' · ')
  document.querySelector('#dialog-ingredients').innerHTML = data ? data.ingredients.map(item => `<li><label><input type="checkbox"><span>${esc(item)}</span></label></li>`).join('') : '<li class="missing-detail">Ingredients for this recipe have not been added yet.</li>'
  document.querySelector('#dialog-directions').innerHTML = data ? data.directions.map(item => `<li>${esc(item)}</li>`).join('') : '<li class="missing-detail">Preparation steps for this recipe have not been added yet.</li>'
  dialog.showModal()
}
document.querySelector('#search').addEventListener('input', render)
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => { document.querySelector('.filter.active').classList.remove('active'); btn.classList.add('active'); render() }))
document.querySelectorAll('.season-tab').forEach(btn => btn.addEventListener('click', () => {
  document.querySelector('.season-tab.active').classList.remove('active')
  btn.classList.add('active')
  const season = btn.dataset.season
  document.querySelector('#season-caption').textContent = season === 'All' ? 'Explore every zero-proof recipe in the collection.' : seasonDescriptions[season]
  document.querySelector('.catalog-head h3').textContent = season === 'All' ? 'Every pour, in one place' : `${season} favourites`
  renderFeatured(season)
  render()
}))
const heroArt = document.querySelector('.hero-art')
if (heroArt && !prefersReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  heroArt.addEventListener('pointermove', event => {
    const bounds = heroArt.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    heroArt.style.setProperty('--pointer-x', `${x * 10}px`)
    heroArt.style.setProperty('--pointer-y', `${y * 10}px`)
  })
  heroArt.addEventListener('pointerleave', () => {
    heroArt.style.setProperty('--pointer-x', '0px')
    heroArt.style.setProperty('--pointer-y', '0px')
  })
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
render()
