import './style.css'
import './brand.css'
import './recipe-details.css'
import './glass-panels.css'
import './motion.css'
import './community.css'
import './theme.css'
import { initThemeToggle } from './theme.js'
import defaultPhoto from './assets/mocktails/peach-bellini.jpg'

const STORE_KEY = 'stillroom-community-recipes-v1'
const baseUrl = import.meta.env.BASE_URL
const app = document.querySelector('#community-app')
const safeRead = () => {
  try {
    const value = JSON.parse(localStorage.getItem(STORE_KEY) || '[]')
    return Array.isArray(value) ? value.filter(validRecipe) : []
  } catch { return [] }
}
const validRecipe = (recipe) => recipe && typeof recipe.title === 'string' && Array.isArray(recipe.ingredients) && Array.isArray(recipe.directions)
const esc = (value) => String(value).replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[char]))
const encodeRecipe = (recipe) => {
  const bytes = new TextEncoder().encode(JSON.stringify(recipe))
  let binary = ''
  bytes.forEach(byte => { binary += String.fromCharCode(byte) })
  return btoa(binary).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '')
}
const decodeRecipe = (payload) => {
  const base64 = payload.replaceAll('-', '+').replaceAll('_', '/') + '='.repeat((4 - payload.length % 4) % 4)
  const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0))
  return JSON.parse(new TextDecoder().decode(bytes))
}
const cleanLines = (value, limit) => value.split('\n').map(line => line.trim()).filter(Boolean).slice(0, limit)
const seasonNames = { Spring:'Spring · ฤดูใบไม้ผลิ', Summer:'Summer · ฤดูร้อน', Autumn:'Autumn · ฤดูใบไม้ร่วง', Winter:'Winter · ฤดูหนาว' }
let recipes = safeRead()

app.innerHTML = `
  <header class="nav glass community-nav">
    <a class="brand" href="${baseUrl}" aria-label="DR.JAY SPUCATH home"><span class="brand-mark">D</span><span>DR.JAY SPUCATH<small>ZERO-PROOF CLUB</small></span></a>
    <nav><a href="${baseUrl}">The collection</a><a class="current" href="${baseUrl}community.html">Community</a><a href="${baseUrl}#ritual">Our ritual</a></nav>
    <div class="nav-actions"><button class="theme-toggle" type="button" aria-label="Switch to dark mode" title="Switch to dark mode"><span class="theme-toggle-icon" aria-hidden="true">☾</span></button><a class="nav-cta" href="${baseUrl}#collection">Explore recipes <span>↗</span></a></div>
  </header>
  <main class="community-main">
    <section class="community-hero reveal-on-scroll is-visible">
      <span class="eyebrow"><i></i> THE DR.JAY SPUCATH COMMUNITY</span>
      <h1>Good things<br><em>are better shared.</em></h1>
      <p>Post a favourite pour, pass it to a friend, and find something new from another home bar.</p>
      <button class="button dark open-share-dialog" type="button">Share your recipe <span>↓</span></button>
      <div class="community-glow"></div>
    </section>
    <section class="community-content">
      <div class="community-feed-head"><div><span class="eyebrow">COMMUNITY RECIPE BOX</span><h2>Shared by home mixologists</h2></div><span class="local-note">Saved in this browser · Share links to pass recipes along</span></div>
      <div class="community-grid" id="community-grid"></div>
      <div class="empty-community glass" id="empty-community"><span>✳</span><h3>Your recipe box is ready.</h3><p>Be the first to add a mocktail, or open a recipe link someone shared with you.</p><button type="button" class="text-link open-share-dialog">Add the first recipe <span>＋</span></button></div>
    </section>
    <dialog class="share-dialog" id="share-recipe-dialog" aria-labelledby="share-dialog-title">
      <button class="share-dialog-close" type="button" aria-label="Close recipe form">×</button>
      <section class="share-section" id="share-recipe">
      <div class="share-intro"><span class="eyebrow">YOUR TURN AT THE BAR</span><h2 id="share-dialog-title">Pour us<br><em>something new.</em></h2><p>Add ingredients and steps. Your recipe will appear in this browser’s community recipe box, ready to share by link.</p><div class="share-mark">S<span>✳</span></div></div>
      <form id="recipe-form" class="recipe-form glass">
        <label class="field"><span>Recipe name *</span><input name="title" maxlength="80" required placeholder="e.g. Garden Party Spritz"></label>
        <div class="form-row">
          <label class="field"><span>Season</span><select name="season"><option value="Spring">Spring</option><option value="Summer" selected>Summer</option><option value="Autumn">Autumn</option><option value="Winter">Winter</option></select></label>
          <label class="field"><span>Servings</span><input name="servings" type="number" min="1" max="30" value="2"></label>
          <label class="field"><span>Prep time (min)</span><input name="prep" type="number" min="1" max="360" value="5"></label>
        </div>
        <label class="field"><span>Flavour notes</span><input name="flavor" maxlength="160" placeholder="Bright citrus, fresh mint, lightly sparkling"></label>
        <div class="field photo-field"><span>Drink photo <small>optional · choose a file or paste a photo URL</small></span><label class="file-picker"><input id="photo-file" name="photoFile" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><span class="file-picker-icon">＋</span><span><b>Choose image file</b><small>JPG, PNG, WebP or GIF · up to 8 MB</small></span></label><div class="photo-preview" id="photo-preview" hidden><img id="photo-preview-image" alt="Recipe photo preview"><button type="button" id="remove-photo" aria-label="Remove selected photo">×</button></div><label class="field photo-url-field"><span>Or use a photo URL</span><input name="image" type="url" placeholder="https://…"></label></div>
        <label class="field"><span>Ingredients * <small>one per line</small></span><textarea name="ingredients" rows="5" required placeholder="1 oz fresh lime juice&#10;½ cucumber, sliced&#10;3 oz club soda"></textarea></label>
        <label class="field"><span>Directions * <small>one step per line</small></span><textarea name="directions" rows="5" required placeholder="Muddle the cucumber and lime.&#10;Shake with ice, then strain into a glass.&#10;Top with soda and garnish."></textarea></label>
        <button class="button dark submit-recipe" type="submit">Add to community <span>✳</span></button>
        <p class="form-footnote">Your recipe stays on this device. Use its Share button to create a link others can open and save.</p>
      </form>
      </section>
    </dialog>
  </main>
  <footer><a class="brand" href="${baseUrl}"><span class="brand-mark">D</span><span>DR.JAY SPUCATH<small>ZERO-PROOF CLUB</small></span></a><span>Made for the moments that matter.</span><a href="${baseUrl}#collection">Back to recipes ↑</a></footer>
  <dialog id="community-dialog" class="recipe-dialog"><button class="close" aria-label="Close dialog">×</button><div class="recipe-cover"><img id="community-dialog-image" alt=""><span class="recipe-cover-wash"></span><span class="recipe-cover-label">COMMUNITY · ZERO-PROOF RECIPE</span></div><div class="dialog-content"><div class="dialog-heading"><span class="eyebrow" id="community-dialog-season"></span><h2 id="community-dialog-title"></h2><span class="recipe-meta" id="community-dialog-meta"></span><div class="flavor-box"><span>Flavour notes</span><p id="community-dialog-flavor"></p></div></div><section class="recipe-section"><h3>Ingredients</h3><ul id="community-dialog-ingredients"></ul></section><section class="recipe-section directions-section"><h3>Directions</h3><ol id="community-dialog-directions"></ol></section></div></dialog>
  <div class="community-toast" id="community-toast" role="status" aria-live="polite"></div>
`

initThemeToggle()

const grid = document.querySelector('#community-grid')
const empty = document.querySelector('#empty-community')
const dialog = document.querySelector('#community-dialog')
const shareDialog = document.querySelector('#share-recipe-dialog')
const toast = document.querySelector('#community-toast')
const persist = () => localStorage.setItem(STORE_KEY, JSON.stringify(recipes))
let toastTimer
const showToast = (message) => {
  toast.textContent = message
  toast.classList.add('visible')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000)
}
const recipeImage = (recipe) => {
  const image = String(recipe.image || '')
  const embeddedImage = /^data:image\/(?:jpeg|png|webp|gif);base64,[A-Za-z0-9+/]+={0,2}$/i.test(image)
  return image.startsWith('/') || /^https:\/\//i.test(image) || embeddedImage ? image : defaultPhoto
}
const resizeImage = async (file, maxSide = 1000, quality = .76) => {
  if (!file.type.startsWith('image/')) throw new Error('Choose an image file.')
  if (file.size > 8 * 1024 * 1024) throw new Error('Image files must be smaller than 8 MB.')
  const bitmap = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  let side = maxSide
  let dataUrl = ''
  do {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height))
    canvas.width = Math.max(1, Math.round(bitmap.width * scale))
    canvas.height = Math.max(1, Math.round(bitmap.height * scale))
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    dataUrl = canvas.toDataURL('image/jpeg', quality)
    side = Math.floor(side * .78)
    quality = Math.max(.48, quality - .06)
  } while (dataUrl.length > 160_000 && side > 380)
  bitmap.close?.()
  return dataUrl
}
const openRecipe = (recipe) => {
  document.querySelector('#community-dialog-image').src = recipeImage(recipe)
  document.querySelector('#community-dialog-image').alt = `${recipe.title} mocktail`
  document.querySelector('#community-dialog-season').textContent = `${seasonNames[recipe.season] || 'Community recipe'} · ZERO PROOF`
  document.querySelector('#community-dialog-title').textContent = recipe.title
  document.querySelector('#community-dialog-meta').textContent = `${recipe.servings || 2} servings${recipe.prep ? ` · ${recipe.prep} min prep` : ''}`
  document.querySelector('#community-dialog-flavor').textContent = recipe.flavor || 'A fresh zero-proof pour from the community.'
  document.querySelector('#community-dialog-ingredients').innerHTML = recipe.ingredients.map(item => `<li><label><input type="checkbox"><span>${esc(item)}</span></label></li>`).join('')
  document.querySelector('#community-dialog-directions').innerHTML = recipe.directions.map(item => `<li>${esc(item)}</li>`).join('')
  dialog.showModal()
}
const render = () => {
  empty.hidden = recipes.length > 0
  grid.innerHTML = recipes.map(recipe => `<article class="community-card"><button class="community-card-main" data-id="${esc(recipe.id)}"><div class="community-card-image"><img loading="lazy" src="${esc(recipeImage(recipe))}" alt="${esc(recipe.title)}"><span>${esc(seasonNames[recipe.season] || 'Community recipe')}</span></div><div class="community-card-copy"><small>SHARED RECIPE</small><h3>${esc(recipe.title)}</h3><p>${esc(recipe.flavor || 'A fresh zero-proof pour from the community.')}</p><span class="community-card-link">See ingredients & directions <b>↗</b></span></div></button><div class="community-card-actions"><span>${recipe.servings || 2} servings · ${recipe.prep || 5} min</span><button class="share-recipe" data-id="${esc(recipe.id)}">Share ↗</button><button class="delete-recipe" data-id="${esc(recipe.id)}" aria-label="Remove ${esc(recipe.title)}">×</button></div></article>`).join('')
  grid.querySelectorAll('.community-card-main').forEach(button => button.addEventListener('click', () => {
    const recipe = recipes.find(item => item.id === button.dataset.id)
    if (recipe) openRecipe(recipe)
  }))
  grid.querySelectorAll('.share-recipe').forEach(button => button.addEventListener('click', () => shareRecipe(button.dataset.id)))
  grid.querySelectorAll('.delete-recipe').forEach(button => button.addEventListener('click', () => {
    recipes = recipes.filter(item => item.id !== button.dataset.id)
    persist(); render(); showToast('Recipe removed from this browser.')
  }))
}
const shareRecipe = async (id) => {
  const recipe = recipes.find(item => item.id === id)
  if (!recipe) return
  let shareCopy = recipe
  if (recipe.image?.startsWith('data:')) {
    try {
      const blob = await (await fetch(recipe.image)).blob()
      shareCopy = { ...recipe, image: await resizeImage(blob, 460, .56) }
    } catch { /* Keep the saved image if it cannot be reduced for sharing. */ }
  }
  const url = new URL(location.href)
  url.search = ''
  url.searchParams.set('recipe', encodeRecipe(shareCopy))
  try {
    if (navigator.share) await navigator.share({ title: recipe.title, text: `A mocktail recipe from DR.JAY SPUCATH: ${recipe.title}`, url: url.toString() })
    else { await navigator.clipboard.writeText(url.toString()); showToast('Share link copied. Send it to a friend!') }
  } catch {
    try { await navigator.clipboard.writeText(url.toString()); showToast('Share link copied. Send it to a friend!') }
    catch { window.prompt('Copy this recipe link:', url.toString()) }
  }
}

let selectedPhoto = ''
const photoInput = document.querySelector('#photo-file')
const photoPreview = document.querySelector('#photo-preview')
const previewImage = document.querySelector('#photo-preview-image')
photoInput.addEventListener('change', async () => {
  const file = photoInput.files?.[0]
  if (!file) return
  try {
    selectedPhoto = await resizeImage(file)
    previewImage.src = selectedPhoto
    photoPreview.hidden = false
    showToast('Photo ready to add to your recipe.')
  } catch (error) {
    photoInput.value = ''
    selectedPhoto = ''
    showToast(error.message || 'Could not load that image.')
  }
})
document.querySelector('#remove-photo').addEventListener('click', () => {
  selectedPhoto = ''; photoInput.value = ''; previewImage.removeAttribute('src'); photoPreview.hidden = true
})

document.querySelectorAll('.open-share-dialog').forEach(button => button.addEventListener('click', () => shareDialog.showModal()))
shareDialog.querySelector('.share-dialog-close').addEventListener('click', () => shareDialog.close())
shareDialog.addEventListener('click', event => { if (event.target === shareDialog) shareDialog.close() })

document.querySelector('#recipe-form').addEventListener('submit', event => {
  event.preventDefault()
  const form = event.currentTarget
  const values = new FormData(form)
  const ingredients = cleanLines(String(values.get('ingredients') || ''), 30)
  const directions = cleanLines(String(values.get('directions') || ''), 25)
  let image = selectedPhoto || String(values.get('image') || '').trim()
  if (image && !selectedPhoto) {
    try { const parsed = new URL(image); if (parsed.protocol !== 'https:') image = '' }
    catch { image = '' }
  }
  if (!ingredients.length || !directions.length) return showToast('Please add ingredients and directions first.')
  const recipe = {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
    title: String(values.get('title') || '').trim(), season: String(values.get('season') || 'Summer'),
    servings: Number(values.get('servings')) || 2, prep: Number(values.get('prep')) || 5,
    flavor: String(values.get('flavor') || '').trim(), image, ingredients, directions, createdAt: new Date().toISOString()
  }
  if (!recipe.title) return showToast('Please name your recipe.')
  recipes.unshift(recipe)
  persist(); render(); form.reset(); selectedPhoto = ''; photoPreview.hidden = true; previewImage.removeAttribute('src')
  form.elements.servings.value = '2'; form.elements.prep.value = '5'; form.elements.season.value = 'Summer'
  shareDialog.close()
  showToast('Your mocktail is in the community recipe box!')
  document.querySelector('#community-grid').scrollIntoView({ behavior: 'smooth', block: 'start' })
})

dialog.querySelector('.close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close() })
render()

const sharedPayload = new URLSearchParams(location.search).get('recipe')
if (sharedPayload) {
  try {
    const shared = decodeRecipe(sharedPayload)
    if (validRecipe(shared) && shared.title.length <= 80 && shared.ingredients.length > 0 && shared.ingredients.length <= 30 && shared.directions.length > 0 && shared.directions.length <= 25 && shared.ingredients.every(item => typeof item === 'string') && shared.directions.every(item => typeof item === 'string')) {
      if (!recipes.some(recipe => recipe.id === shared.id)) {
        recipes.unshift({ ...shared, id: shared.id || `${Date.now()}-shared` })
        persist(); render(); showToast('A friend’s recipe was added to this browser.')
      }
    } else showToast('That recipe link is incomplete.')
  } catch { showToast('Could not read that recipe link.') }
  history.replaceState({}, '', `${baseUrl}community.html`)
}
