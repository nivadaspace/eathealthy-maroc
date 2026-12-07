const keys='language hero intro start planner recipes nutrition shopping budget people days generate estimate adult age weight height sex male female activity low light moderate high calculate download disclaimer day total minimum breakfast lunch dinner ingredients protein carbs fat kcal bmi bmr tdee grams units empty'.split(' ');
const translations={fr:['Langue','Bien manger, au bon prix.','Des repas marocains variés, adaptés à votre budget. Planifiez, cuisinez et faites vos courses simplement.','Créer mon menu','Mon menu','Recettes marocaines','Calculateur nutritionnel','Liste de courses','Budget total (DH)','Personnes','Jours','Générer','Prix indicatifs des quantités consommées, hors épices, énergie et pertes.','Pour adultes uniquement, hors grossesse et allaitement. Estimation non médicale.','Âge (ans)','Poids (kg)','Taille (cm)','Sexe physiologique','Homme','Femme','Activité','Sédentaire','Légère','Modérée','Élevée','Calculer','Télécharger la liste','Valeurs approximatives, menus non personnalisés. Allergènes possibles : lait, gluten, œufs, poisson, arachides. Consultez un professionnel si besoin.','Jour','Coût total','Budget insuffisant. Minimum estimé','Petit déjeuner','Déjeuner','Dîner','Ingrédients','Protéines','Glucides','Lipides','kcal','IMC','Métabolisme de base','Maintien estimé','g','unités','Générez un menu pour commencer.'],en:['Language','Eat well, spend wisely.','Varied Moroccan meals for your budget. Plan, cook and shop easily.','Create my menu','Meal planner','Moroccan recipes','Nutrition calculator','Shopping list','Total budget (MAD)','People','Days','Generate','Estimated cost of consumed quantities, excluding spices, energy and waste.','Adults only, excluding pregnancy and breastfeeding. Non-medical estimates.','Age (years)','Weight (kg)','Height (cm)','Physiological sex','Male','Female','Activity','Sedentary','Light','Moderate','High','Calculate','Download list','Approximate values and non-personalized menus. Possible allergens: milk, gluten, eggs, fish, peanuts. Consult a professional if needed.','Day','Total cost','Budget too low. Estimated minimum','Breakfast','Lunch','Dinner','Ingredients','Protein','Carbs','Fat','kcal','BMI','Basal metabolic rate','Estimated maintenance','g','units','Generate a menu to begin.'],ar:['اللغة','غذاء صحي بسعر مناسب','وجبات مغربية متنوعة تناسب ميزانيتك. خطط واطبخ وتسوق بسهولة.','أنشئ قائمتي','تخطيط الوجبات','وصفات مغربية','حاسبة التغذية','قائمة التسوق','الميزانية الإجمالية (درهم)','الأشخاص','الأيام','إنشاء','أسعار تقديرية للكميات المستهلكة دون التوابل والطاقة والهدر.','للبالغين فقط باستثناء الحمل والرضاعة. تقديرات غير طبية.','العمر (سنة)','الوزن (كغ)','الطول (سم)','الجنس الفسيولوجي','ذكر','أنثى','النشاط','خامل','خفيف','متوسط','مرتفع','احسب','تحميل القائمة','قيم تقريبية ووجبات غير مخصصة. مسببات حساسية محتملة: الحليب والغلوتين والبيض والسمك والفول السوداني. استشر مختصاً عند الحاجة.','اليوم','التكلفة الإجمالية','الميزانية غير كافية. الحد الأدنى التقديري','الفطور','الغداء','العشاء','المكونات','البروتين','الكربوهيدرات','الدهون','سعرة','مؤشر كتلة الجسم','الأيض الأساسي','احتياج الحفاظ على الوزن','غ','وحدات','أنشئ قائمة وجبات للبدء.'],dar:['اللغة','ناكلو صحي وبثمن مناسب','ماكلة مغربية متنوعة على قد الميزانية ديالك. نظم الماكلة وطيب وتقضى بسهولة.','وجد المينيو ديالي','المينيو ديالي','وصفات مغربية','حاسبة التغذية','لائحة التقضية','الميزانية كاملة (درهم)','شحال من واحد','الأيام','وجد المينيو','الثمن تقريبي ديال الكمية المستعملة بلا عطرية ولا طاقة ولا ضياع.','غير للكبار بلا حمل ولا رضاعة. هادشي غير تقدير ماشي طبي.','العمر (عام)','الوزن (كيلو)','الطول (سم)','الجنس الفيزيولوجي','راجل','مرا','الحركة','قليلة بزاف','خفيفة','متوسطة','كثيرة','حسب','حمل اللائحة','القيم تقريبية والمينيو ماشي شخصي. ممكن حساسية من الحليب والغلوتين والبيض والحوت والكاوكاو. سول مختص إلا احتجتي.','نهار','الثمن كامل','الميزانية ما كافياش. أقل ثمن تقريبي','الفطور','الغدا','العشا','المقادير','بروتين','نشويات','دهون','كالوري','مؤشر كتلة الجسم','الحرق الأساسي','الحاجة باش يبقى الوزن','غ','وحدات','وجد المينيو باش تبدا.']};
const ui = {
  fr: { darkMode: 'Mode sombre', navigation: 'Navigation principale', credits: 'Crédits photos', photoEdits: 'Photos redimensionnées et converties en WebP, avec recadrage à l’affichage.' },
  ar: { darkMode: 'الوضع الداكن', navigation: 'التنقل الرئيسي', credits: 'حقوق الصور', photoEdits: 'أُعيد تحجيم الصور وتحويلها إلى WebP مع اقتصاصها عند العرض.' },
  dar: { darkMode: 'الوضع الغامق', navigation: 'التنقل الرئيسي', credits: 'حقوق التصاور', photoEdits: 'بدّلنا الحجم ديال التصاور وحوّلناهم لـ WebP، وكيبان غير جزء منهم فالعرض.' },
  en: { darkMode: 'Dark mode', navigation: 'Main navigation', credits: 'Photo credits', photoEdits: 'Photos resized and converted to WebP, with cropping on display.' }
};
const recipePhotos = {
  'Tajine de poulet': 'tagine',
  'Couscous aux légumes': 'couscous',
  'Harira simplifiée': 'harira'
};
const mealLabels = { b: 'breakfast', l: 'lunch', d: 'dinner' };
const $ = id => document.getElementById(id);
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let lang = 'fr', current = null, nut = null;
const checked = new Set();
const tr = key => ui[lang][key] ?? translations[lang][keys.indexOf(key)];
const idx = () => ['fr', 'ar', 'dar', 'en'].indexOf(lang);
const num = (value, digits = 0) => Number(value).toFixed(digits);
const money = value => num(value, 2) + ' DH';
const name = key => foods[key][0][idx()];
const qty = (key, amount) => num(amount) + ' ' + tr(key === 'egg' ? 'units' : 'grams');
const metrics = x => `${num(x.kcal)} ${tr('kcal')} · ${tr('protein')} ${num(x.p)} ${tr('grams')} · ${tr('carbs')} ${num(x.c)} ${tr('grams')} · ${tr('fat')} ${num(x.f)} ${tr('grams')}`;

function isDark() {
  const theme = document.documentElement.dataset.theme;
  return theme ? theme === 'dark' : systemTheme.matches;
}

function syncTheme() {
  const dark = isDark();
  $('theme').setAttribute('aria-pressed', String(dark));
  $('theme').firstElementChild.textContent = dark ? '☀' : '☾';
}

function syncNavigation() {
  document.querySelectorAll('.section-nav a').forEach(link => {
    if (link.hash === location.hash) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function chart(rows, maximum, unit) {
  return `<div class="chart">${rows.map(([key, value]) => `
    <div class="chart-row">
      <span>${tr(key)}</span><strong>${num(value)} ${tr(unit)}</strong>
      <span class="chart-track" aria-hidden="true">
        <span class="chart-fill" style="width:${maximum ? value / maximum * 100 : 0}%"></span>
      </span>
    </div>`).join('')}</div>`;
}

function renderRecipes() {
  const openRecipes = new Set(Array.from($('cards').querySelectorAll('details[open]'), details => details.dataset.recipe));
  $('cards').innerHTML = recipes.map(([names, meal, emoji, ingredients, instructions], index) => {
    const x = Core.sum(ingredients);
    const photo = recipePhotos[names[0]];
    const media = photo
      ? `<img src="assets/photos/${photo}.webp" alt="" loading="lazy" decoding="async">`
      : emoji;
    return `<article class="recipe">
      <div class="recipe-media" aria-hidden="true">${media}</div>
      <div class="recipe-body">
        <small>${tr(mealLabels[meal])}</small>
        <h3>${names[idx()]}</h3>
        <p class="metrics">${money(x.cost)} · ${num(x.kcal)} ${tr('kcal')}</p>
        ${chart([['protein', x.p], ['carbs', x.c], ['fat', x.f]], x.p + x.c + x.f, 'grams')}
        <details data-recipe="${index}" ${openRecipes.has(String(index)) ? 'open' : ''}>
          <summary>${tr('ingredients')}</summary>
          <ul>${Object.entries(ingredients).map(([key, amount]) => `<li>${name(key)} — ${qty(key, amount)}</li>`).join('')}</ul>
          <p>${instructions[idx()]}</p>
        </details>
      </div>
    </article>`;
  }).join('');
}

function render() {
  document.documentElement.lang = lang === 'dar' ? 'ary' : lang;
  document.documentElement.dir = ['ar', 'dar'].includes(lang) ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(element => element.textContent = tr(element.dataset.t));
  document.querySelector('.section-nav').setAttribute('aria-label', tr('navigation'));
  renderRecipes();
  renderPlan();
  renderNut();
}
function renderPlan() {
  if (!current?.days.length) {
    $('plan').textContent = current ? tr('minimum') + ' : ' + money(current.minimum) : tr('empty');
    $('list').textContent = tr('empty');
    $('export').disabled = true;
    return;
  }
  const days = current.days.map((day, index) => `
    <article class="day">
      <h3>${tr('day')} ${index + 1}</h3>
      ${day.items.map(recipe => `<p>${tr(mealLabels[recipe[1]])}: ${recipe[0][idx()]}</p>`).join('')}
      <p class="metrics">${money(day.cost)} / 1 · ${metrics(day)}</p>
    </article>`).join('');
  $('plan').innerHTML = `<p class="metrics">${tr('total')}: ${money(current.total)}</p><div class="days">${days}</div>`;
  $('list').innerHTML = Object.entries(current.shopping).map(([key, amount]) => `
    <label class="check">
      <input type="checkbox" data-food="${key}" ${checked.has(key) ? 'checked' : ''}>
      ${name(key)} — ${qty(key, amount)}
    </label>`).join('');
  $('export').disabled = false;
}

function renderNut() {
  if (!nut) return;
  $('nutritionresult').innerHTML = `<div class="result">
    <p>${tr('bmi')}: <strong>${num(nut.bmi, 1)} kg/m²</strong></p>
    ${chart([['bmr', nut.bmr], ['tdee', nut.tdee]], nut.tdee, 'kcal')}
  </div>`;
}

$('theme').addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('eathealthy-theme', theme); } catch {}
  syncTheme();
});
systemTheme.addEventListener('change', syncTheme);
window.addEventListener('hashchange', syncNavigation);
syncTheme();
syncNavigation();
$('lang').addEventListener('change',e=>{lang=e.target.value;try{localStorage.setItem('eathealthy-lang',lang)}catch{}render()});$('planform').addEventListener('submit',e=>{e.preventDefault();current=Core.plan(+$('budget').value,+$('people').value,+$('days').value);checked.clear();renderPlan()});$('nutform').addEventListener('submit',e=>{e.preventDefault();nut=Core.nutrition(+$('age').value,+$('weight').value,+$('height').value,$('sex').value,+$('activity').value);renderNut()});$('list').addEventListener('change',e=>{if(e.target.dataset.food){if(e.target.checked)checked.add(e.target.dataset.food);else checked.delete(e.target.dataset.food)}});$('export').addEventListener('click',()=>{if(!current?.shopping)return;const body=tr('shopping')+'\n'+Object.entries(current.shopping).map(([k,q])=>`${checked.has(k)?'[x]':'[ ]'} ${name(k)} — ${qty(k,q)}`).join('\n')+'\n'+tr('total')+': '+money(current.total);const url=URL.createObjectURL(new Blob([body],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='eathealthy-courses.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});try{const saved=localStorage.getItem('eathealthy-lang');if(Object.hasOwn(translations,saved))lang=saved}catch{}$('lang').value=lang;render();
