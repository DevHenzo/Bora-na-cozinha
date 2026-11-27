const recipeCategories = [
  { name: 'Bolos', description: 'Bolos fofinhos, caseiros e deliciosos para qualquer ocasião.' },
  { name: 'Doces', description: 'Docinhos e guloseimas para adoçar o seu dia.' },
  { name: 'Sobremesas', description: 'Delícias para finalizar qualquer refeição com sabor.' },
  { name: 'Massas', description: 'Lasanhas, macarrões e massas para todos os gostos.' },
  { name: 'Carnes', description: 'Receitas com carnes suculentas, assadas e bem temperadas.' },
  { name: 'Almoço e Janta', description: 'Pratos práticos e saborosos para as refeições do dia a dia.' },
  { name: 'Bebidas', description: 'Sucos, vitaminas e bebidas refrescantes para todos os momentos.' },
  { name: 'Café da Manhã', description: 'Receitas simples e gostosas para começar bem o dia.' },
  { name: 'Lanche', description: 'Lanches rápidos, salgados e gostosuras para qualquer hora.' }
];

const featuredProductNames = [
  'Panela de Pressão Alumínio Craqueado 4,5L',
  'Forma de Pudim e Bolo em Alumínio 24cm ou 26cm 2500ml',
  'Kit 3 Colheres de Pau e Concha em Madeira Natural Utensílios de Cozinha'
];

const utensilDisplayNames = Object.freeze({
  'forma para bolo': 'Forma',
  'forma para brownie': 'Forma',
  'forma de pudim': 'Forma',
  formas: 'Formas',
  'panela para refogado': 'Panela',
  'panela para banho-maria': 'Panela',
  'batedor de arame': 'Fouet',
  'refratario para torta': 'Refratário',
  'assadeira para banho-maria': 'Assadeira',
  'prato raso': 'Prato raso',
  tijelas: 'Tigelas',
});

const utensilImageAliases = Object.freeze({
  'tacas ou recipiente': 'recipiente',
  taca: 'taca',
  'colher para sobremesa': 'colher',
  'colheres de sopa': 'colher',
  'panela de pressao': 'panela de pressao',
  'travessa de vidro': 'refratario',
  'bowl (tigela)': 'tigela',
  'espatula para bolo': 'espatula',
  'prato raso': 'prato',
  'peneira fina': 'peneira',
  'espremedor de batatas': 'espemedor de batatas',
});

const utensilImages = Object.freeze({
// TALHERES & PRATOS //
  colher: 'assets/images/utensilios/colher.webp',
  garfo: 'assets/images/utensilios/garfo.webp',
  faca: 'assets/images/utensilios/faca.webp',
  prato: 'assets/images/utensilios/prato.webp',
  'prato fundo': 'assets/images/utensilios/prato-fundo.webp',
  'prato de sobremesa': 'assets/images/utensilios/prato.webp',
  copo: 'assets/images/utensilios/copo.webp',
  caneca: 'assets/images/utensilios/caneca.webp',
  
// UTENSÍLIOS //
  'colher de pau': 'assets/images/utensilios/colher-de-pau.webp',
  'colher de silicone': 'assets/images/utensilios/colher-de-silicone.webp',
  concha: 'assets/images/utensilios/concha.webp',
  espatula: 'assets/images/utensilios/espatula.webp',
  escumadeira: 'assets/images/utensilios/escumadeira.webp',
  'pincel de silicone': 'assets/images/utensilios/pincel-de-silicone.webp',
  fouet: 'assets/images/utensilios/fouet.webp',
  'tabua de corte': 'assets/images/utensilios/tabua-de-corte.webp',
  'rolo de massa': 'assets/images/utensilios/rolo-de-massa.webp',
  peneira: 'assets/images/utensilios/peneira.webp',
  'espemedor de batatas': 'assets/images/utensilios/espremedor-de-batatas.webp',
  'espatula de silicone': 'assets/images/utensilios/espatula-de-silicone.webp',
  'descascador de legumes': 'assets/images/utensilios/descascador-de-legumes.webp',

// FORMAS //
  forma: 'assets/images/utensilios/forma.webp',
  formas: 'assets/images/utensilios/Formas.webp',
  'forma de bolo': 'assets/images/utensilios/forma-de-bolo.webp',
  assadeira: 'assets/images/utensilios/assadeira.webp',
  
// ELETRODOMÉSTICOS //
  liquidificador: 'assets/images/utensilios/liquidificador.webp',
  batedeira: 'assets/images/utensilios/batedeira.webp',
  'air fryer': 'assets/images/utensilios/air-fryer.webp',
  
// PANELAS //
  panela: 'assets/images/utensilios/panela.webp',
  panelas: 'assets/images/utensilios/panelas.webp',
  'panela grande': 'assets/images/utensilios/panela-grande.webp',
  'panela de pressao': 'assets/images/utensilios/panela-de-pressao.webp',
  frigideira: 'assets/images/utensilios/frigideira.webp',
  'escorredor de macarrao': 'assets/images/utensilios/escorredor-de-macarrao.webp',

// RECEPIENTES //
  recipiente: 'assets/images/utensilios/recipiente.webp',
  refratario: 'assets/images/utensilios/refratario.webp',
  'travessa de vidro': 'assets/images/utensilios/refratario.webp',
  tigela: 'assets/images/utensilios/tigela.webp',
  tigelas: 'assets/images/utensilios/tigelas.webp',
  taca: 'assets/images/utensilios/taca.webp',
  bowl: 'assets/images/utensilios/bowl.webp',
  'copo medidor': 'assets/images/utensilios/copo-medidor.webp',
  vasilha: 'assets/images/utensilios/vasilha.webp',
  'potes': 'assets/images/utensilios/potes.webp',

// PAPEIS //
  'papel manteiga': 'assets/images/utensilios/papel-manteiga.webp',
  'papel aluminio': 'assets/images/utensilios/papel-aluminio.webp',
  'papel toalha': 'assets/images/utensilios/papel-toalha.webp',
  'plastico filme': 'assets/images/utensilios/plastico-filme.webp',
  'saco de confeitar': 'assets/images/utensilios/saco-confeitar.webp',
});

let recipeData = [];
const RECIPE_PAGE_SIZE = 12;

function getRecipePageUrl(recipeId) {
  return new URL(`receitas/${encodeURIComponent(recipeId)}/`, document.baseURI).href;
}

function getRecipeTimeDisplay(recipe) {
  const value = typeof recipe?.time === 'string' ? recipe.time.trim() : '';
  if (!value) {
    return '';
  }

  const simpleDurationPattern = /^(?=.*\d)(?:(?:\d+)\s*(?:h|hr|hrs|hora|horas))?(?:\s*(?:\d+)\s*(?:m|min|mins|minuto|minutos))?$/i;
  if (simpleDurationPattern.test(value)) {
    return value;
  }

  const blockedPatterns = /(informado|não informado|sem divis|tempo exato de forno|mínimo decorrido|dessalgue de \d+h|refrigeração)/i;
  if (blockedPatterns.test(value)) {
    return '';
  }

  const timeFragments = [...value.matchAll(/(\d+)\s*(h|hr|hora|horas|min|mins|minuto|minutos|minute|minutes)/gi)];
  if (timeFragments.length === 0) {
    return value;
  }

  const useOnlyFirst = value.includes('+') || value.includes('ou mais') || value.toLowerCase().includes('preparo');
  if (useOnlyFirst) {
    const [, amountText, unitText] = timeFragments[0];
    const amount = Number(amountText);
    const unit = unitText.toLowerCase();
    return `${unit.startsWith('h') ? amount * 60 : amount} min`;
  }

  let totalMinutes = 0;
  timeFragments.forEach((match) => {
    const amount = Number(match[1]);
    const unit = match[2].toLowerCase();
    if (unit.startsWith('h')) {
      totalMinutes += amount * 60;
    } else {
      totalMinutes += amount;
    }
  });

  return `${totalMinutes} min`;
}

function renderRecipeCards(container, recipes) {
  container.innerHTML = recipes
    .map((recipe) => {
      const recipeTime = getRecipeTimeDisplay(recipe);

      return `
        <article class="recipe-card" aria-label="${recipe.title}" data-recipe-card="${recipe.id}">
          <a href="${getRecipePageUrl(recipe.id)}" class="recipe-card__link" aria-label="Abrir receita de ${recipe.title}">
            <div class="recipe-card__media">
              <img src="${recipe.image}" alt="${recipe.title}" loading="lazy" />
            </div>
            <div class="recipe-card__body">
              <div class="recipe-card__topline">
                <span class="recipe-card__category">${recipe.category}</span>
                ${recipeTime ? `<span class="recipe-card__time">${recipeTime}</span>` : ''}
              </div>
              <h3>${recipe.title}</h3>
              <p>${recipe.description}</p>
              <div class="recipe-card__meta">
                <span>${recipe.yield}</span>
                <span>${recipe.difficulty}</span>
                <span class="recipe-card__cta" aria-hidden="true">→</span>
              </div>
            </div>
          </a>
        </article>
      `;
    })
    .join('');
}

function getUtensiliosUrl() {
  const script = document.querySelector('script[src$="/js/script.js"], script[src="js/script.js"]');
  const scriptUrl = script?.src
    ? new URL(script.src, document.baseURI)
    : new URL('js/script.js', document.baseURI);
  return new URL('../utensilios.html', scriptUrl).href;
}

async function loadSearchProducts() {
  try {
    const utensilsUrl = getUtensiliosUrl();
    const response = await fetch(utensilsUrl);
    if (!response.ok) {
      throw new Error(`Falha ao carregar os produtos (${response.status}).`);
    }

    const html = await response.text();
    const documentFragment = new DOMParser().parseFromString(html, 'text/html');
    return Array.from(documentFragment.querySelectorAll('.product-card')).map((sourceCard) => {
      const name = sourceCard.querySelector('h3')?.textContent.trim() || '';
      const description = sourceCard.querySelector('.product-card__body p')?.textContent.trim() || '';
      const image = sourceCard.querySelector('.product-card__media img');
      const categoryHeading = sourceCard.closest('.product-category')?.querySelector('h2')?.textContent.trim() || '';

      if (!name || !sourceCard.querySelector('.product-card__body a[href]')) {
        return null;
      }

      const card = sourceCard.cloneNode(true);
      const terms = normalizeSearchText([name, description, categoryHeading, image?.getAttribute('alt') || ''].join(' '))
        .split(/\s+/)
        .filter(Boolean);

      return {
        card,
        name,
        terms
      };
    }).filter(Boolean);
  } catch (error) {
    console.error('Não foi possível carregar os produtos para a busca.', error);
    return [];
  }
}

function normalizeSearchText(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function getCategorySlug(categoryName) {
  return normalizeSearchText(categoryName)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function setupRecipeSearch() {
  const forms = Array.from(document.querySelectorAll('[data-recipe-search-form]'));
  const inputs = Array.from(document.querySelectorAll('[data-recipe-search-input]'));
  const clearButtons = Array.from(document.querySelectorAll('[data-recipe-search-clear]'));
  const emptyMessage = document.querySelector('[data-recipe-search-empty]');
  const recipeGrid = document.querySelector('[data-recipe-grid="featured"]');
  const featuredSection = recipeGrid?.closest('#featured');
  const featuredStoreSection = document.querySelector('#featured-store');
  const featuredProductsGrid = document.querySelector('[data-featured-products-grid]');
  const productsSection = document.querySelector('[data-search-products-section]');
  const productsGrid = document.querySelector('[data-search-products-grid]');
  const loadMoreButton = document.querySelector('[data-load-more-recipes]');
  const loadLessButton = document.querySelector('[data-load-less-recipes]');
  const loadMoreContainer = loadMoreButton?.closest('.recipe-load-more');
  const mobileSearchPanel = document.querySelector('[data-mobile-search-panel]');
  const mobileSearchToggle = document.querySelector('.header-search-toggle');
  const mobileSearchClose = document.querySelector('[data-mobile-search-close]');
  const queryParam = new URLSearchParams(window.location.search).get('q') || '';
  let searchableProducts = [];
  let productsLoaded = false;
  let productLoadingPromise = null;

  inputs.forEach((input) => {
    input.value = recipeGrid ? queryParam : '';
  });

  const closeMobileSearch = () => {
    if (!mobileSearchPanel || !mobileSearchToggle) {
      return;
    }

    mobileSearchPanel.hidden = true;
    mobileSearchToggle.setAttribute('aria-expanded', 'false');
    mobileSearchToggle.setAttribute('aria-label', 'Abrir pesquisa');
  };

  mobileSearchToggle?.addEventListener('click', () => {
    if (!mobileSearchPanel) {
      return;
    }

    mobileSearchPanel.hidden = !mobileSearchPanel.hidden;
    const isOpen = !mobileSearchPanel.hidden;
    mobileSearchToggle.setAttribute('aria-expanded', String(isOpen));
    mobileSearchToggle.setAttribute('aria-label', isOpen ? 'Fechar pesquisa' : 'Abrir pesquisa');

    if (isOpen) {
      mobileSearchPanel.querySelector('[data-recipe-search-input]')?.focus();
    }
  });
  mobileSearchClose?.addEventListener('click', () => {
    closeMobileSearch();
    mobileSearchToggle?.focus();
  });

  const syncSearchInputs = (sourceInput) => {
    inputs.forEach((input) => {
      if (input !== sourceInput) {
        input.value = sourceInput.value;
      }
    });
    clearButtons.forEach((button) => {
      button.hidden = sourceInput.value.length === 0;
    });
  };

  if (!recipeGrid || !emptyMessage) {
    inputs.forEach((input) => input.addEventListener('input', () => syncSearchInputs(input)));
    clearButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const input = button.closest('form')?.querySelector('[data-recipe-search-input]');
        inputs.forEach((searchInput) => {
          searchInput.value = '';
        });
        clearButtons.forEach((clearButton) => {
          clearButton.hidden = true;
        });
        input?.focus();
      });
    });
    forms.forEach((form) => {
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const sourceInput = form.querySelector('[data-recipe-search-input]');
        const searchUrl = new URL('index.html', getUtensiliosUrl().replace(/utensilios\.html$/, ''));
        searchUrl.searchParams.set('q', sourceInput?.value || '');
        searchUrl.hash = 'featured';
        window.location.href = searchUrl.href;
      });
    });
    return;
  }

  const officialCategoryNames = new Set(recipeCategories.map(({ name }) => normalizeSearchText(name)));
  const searchableRecipes = recipeData.map((recipe) => {
    const terms = normalizeSearchText([
      recipe.title,
      ...getRecipeIngredients(recipe),
      ...recipe.keywords,
      ...recipe.tags
    ].join(' ')).split(/[^a-z0-9]+/).filter(Boolean);

    return {
      recipe,
      terms,
      termSet: new Set(terms),
      categories: new Set([
        recipe.category,
        ...recipe.tags.filter((tag) => officialCategoryNames.has(normalizeSearchText(tag)))
      ].map(normalizeSearchText))
    };
  });
  const categoryParam = new URLSearchParams(window.location.search).get('categoria');
  const initialCategory = recipeCategories.find(({ name }) => getCategorySlug(name) === categoryParam);
  let selectedCategory = initialCategory ? normalizeSearchText(initialCategory.name) : 'all';
  let visibleCount = RECIPE_PAGE_SIZE;
  let hasScrolledForSearch = false;

  const loadProducts = async () => {
    if (!productsGrid || !featuredProductsGrid || productsLoaded) {
      return;
    }

    if (!productLoadingPromise) {
      productLoadingPromise = loadSearchProducts().then((products) => {
        searchableProducts = products;
        const featuredProducts = featuredProductNames.map((name) =>
          searchableProducts.find((product) => product.name === name)
        );

        if (featuredProducts.some((product) => !product)) {
          console.error('Não foi possível encontrar todos os produtos selecionados para a vitrine.');
        } else {
          featuredProductsGrid.append(...featuredProducts.map(({ card }) => card.cloneNode(true)));
        }

        searchableProducts.forEach(({ card }) => productsGrid.append(card));
        setupProductPurchaseMenus();
        productsLoaded = true;
      });
    }

    await productLoadingPromise;
  };

  const scrollToFeatured = () => {
    const target = featuredSection?.hidden ? productsSection : featuredSection;
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateSearchResults = (resetVisibleCount = true) => {
    const query = normalizeSearchText(inputs[0]?.value || '');
    const hasQuery = query.length > 0;
    const queryTerms = query.split(/\s+/).filter(Boolean);
    const hasExactMatch = queryTerms.length > 0 && searchableRecipes.some(({ termSet }) =>
      queryTerms.every((term) => termSet.has(term))
    );
    const filteredRecipes = searchableRecipes
      .filter(({ categories, terms, termSet }) => {
        const categoryMatches = selectedCategory === 'all' || categories.has(selectedCategory);
        const queryMatches = queryTerms.length === 0 || queryTerms.every((term) =>
          hasExactMatch ? termSet.has(term) : terms.some((recipeTerm) => recipeTerm.startsWith(term))
        );
        return categoryMatches && queryMatches;
      })
      .map(({ recipe }) => recipe);

    const filteredProducts = queryTerms.length === 0 || selectedCategory !== 'all'
      ? []
      : searchableProducts.filter(({ terms }) =>
        queryTerms.every((term) => terms.some((productTerm) =>
          productTerm === term || productTerm.startsWith(term)
        ))
      );

    if (resetVisibleCount) {
      visibleCount = RECIPE_PAGE_SIZE;
    }
    renderRecipeCards(recipeGrid, filteredRecipes.slice(0, visibleCount));
    productsGrid?.replaceChildren(...filteredProducts.map(({ card }) => card));

    const hasRecipeResults = filteredRecipes.length > 0;
    const hasProductResults = filteredProducts.length > 0;
    const hasResults = hasRecipeResults || hasProductResults;
    if (featuredSection) {
      featuredSection.hidden = hasQuery && !hasRecipeResults && hasProductResults;
    }
    if (productsSection) {
      productsSection.hidden = !hasQuery || !hasProductResults;
    }
    if (featuredStoreSection) {
      featuredStoreSection.hidden = hasQuery;
    }

    const hasMoreResults = filteredRecipes.length > visibleCount;
    const hasFewerResults = visibleCount > RECIPE_PAGE_SIZE;
    if (loadMoreButton) loadMoreButton.hidden = !hasMoreResults;
    if (loadLessButton) loadLessButton.hidden = !hasFewerResults;
    if (loadMoreContainer) loadMoreContainer.hidden = !hasMoreResults && !hasFewerResults;

    clearButtons.forEach((button) => {
      button.hidden = query.length === 0;
    });
    emptyMessage.textContent = selectedCategory !== 'all' && filteredRecipes.length === 0 && query.length === 0
      ? 'Novas receitas serão adicionadas a esta categoria em breve.'
      : 'Nenhuma receita ou produto encontrado. Tente outra busca.';
    emptyMessage.hidden = hasResults;
  };

  loadMoreButton?.addEventListener('click', () => {
    visibleCount += RECIPE_PAGE_SIZE;
    updateSearchResults(false);
  });
  loadLessButton?.addEventListener('click', () => {
    visibleCount = Math.max(RECIPE_PAGE_SIZE, visibleCount - RECIPE_PAGE_SIZE);
    updateSearchResults(false);
    const scrollTarget = loadLessButton.hidden ? loadMoreButton : loadLessButton;
    scrollTarget?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.querySelectorAll('a[href$="#featured"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (link.getAttribute('href').includes('?categoria=')) {
        return;
      }

      selectedCategory = 'all';
      inputs.forEach((input) => {
        input.value = '';
      });
      clearButtons.forEach((button) => {
        button.hidden = true;
      });
      loadProducts().finally(updateSearchResults);
    });
  });
  inputs.forEach((input) => {
    input.addEventListener('input', () => {
      syncSearchInputs(input);
      updateSearchResults();

      const hasQuery = normalizeSearchText(input.value).length > 0;
      if (!hasQuery) {
        hasScrolledForSearch = false;
      } else if (!hasScrolledForSearch) {
        hasScrolledForSearch = true;
        scrollToFeatured();
      }
    });
  });
  clearButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const input = button.closest('form')?.querySelector('[data-recipe-search-input]');
      inputs.forEach((searchInput) => {
        searchInput.value = '';
      });
      clearButtons.forEach((clearButton) => {
        clearButton.hidden = true;
      });
      updateSearchResults();
      hasScrolledForSearch = false;
      input?.focus();
    });
  });
  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      updateSearchResults();
    });
  });

  updateSearchResults();
  loadProducts().finally(updateSearchResults);

  if (queryParam.trim()) {
    hasScrolledForSearch = true;
    if (mobileSearchPanel && mobileSearchToggle && window.matchMedia('(max-width: 980px)').matches) {
      mobileSearchPanel.hidden = false;
      mobileSearchToggle.setAttribute('aria-expanded', 'true');
      mobileSearchToggle.setAttribute('aria-label', 'Fechar pesquisa');
    }
    window.requestAnimationFrame(scrollToFeatured);
  }
}

function setupNavigation() {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.site-nav');

  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 20);
    });
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        navToggle.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

function setupCategoryCarousel() {
  const grid = document.querySelector('#category-grid');
  const nextButton = document.querySelector('[data-category-scroll-next]');
  const previousButton = document.querySelector('[data-category-scroll-prev]');
  const carousel = grid?.closest('.category-carousel');

  if (!grid || !nextButton || !previousButton || !carousel) {
    return;
  }

  const getScrollAmount = () => {
    const firstCard = grid.querySelector('.category-card');
    if (!firstCard) {
      return 0;
    }

    const gap = Number.parseFloat(window.getComputedStyle(grid).columnGap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const updateButtons = () => {
    const maxScrollLeft = grid.scrollWidth - grid.clientWidth;
    const hasScrolled = grid.scrollLeft > 1;
    carousel.classList.toggle('has-scrolled', hasScrolled);
    previousButton.disabled = !hasScrolled;
    nextButton.disabled = maxScrollLeft <= 1 || grid.scrollLeft >= maxScrollLeft - 1;
  };

  nextButton.addEventListener('click', () => {
    grid.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
  });
  previousButton.addEventListener('click', () => {
    grid.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
  });

  grid.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();
}

function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) {
        return;
      }

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function setupProductCategoryNavigation() {
  const nav = document.querySelector('.product-category-nav');
  if (!nav) {
    return;
  }

  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const updateCurrentCategory = (hash) => {
    const currentLink = links.find((link) => link.hash === hash);
    links.forEach((link) => {
      if (link === currentLink) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  nav.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    if (target && nav.contains(target)) {
      updateCurrentCategory(target.hash);
    }
  });
  window.addEventListener('hashchange', () => updateCurrentCategory(window.location.hash));
  updateCurrentCategory(window.location.hash);
}

function initHomePage() {
  const quickRecipes = recipeData.filter((recipe) => recipe.quick === true);
  const quickGrid = document.querySelector('[data-recipe-grid="quick"]');

  if (quickGrid) {
    renderRecipeCards(quickGrid, quickRecipes.slice(0, RECIPE_PAGE_SIZE));
  }
}

function getRecipeIngredients(recipe) {
  if (Array.isArray(recipe.ingredientGroups) && recipe.ingredientGroups.length > 0) {
    return recipe.ingredientGroups.flatMap((group) => group.ingredients || []);
  }

  if (Array.isArray(recipe.stages)) {
    return recipe.stages.flatMap((stage) => stage.ingredients || []);
  }

  return recipe.ingredients || [];
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}

function normalizeUtensilName(name) {
  return name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('pt-BR')
    .trim()
    .replace(/\s+/g, ' ');
}

//function getRecipeUtensils(recipe) {
//  const utensils = Array.isArray(recipe.stages)
//    ? recipe.stages.flatMap((stage) => Array.isArray(stage.utensils) ? stage.utensils : [])
//    : Array.isArray(recipe.utensils)
//      ? recipe.utensils
//      : [];

  function getRecipeUtensils(recipe) {
    const rootUtensils = Array.isArray(recipe.utensils)
      ? recipe.utensils
        : [];

    const stageUtensils = Array.isArray(recipe.stages)
      ? recipe.stages.flatMap((stage) =>
        Array.isArray(stage.utensils)
          ? stage.utensils
          : []
        )
      : [];

    const utensils = [
      ...rootUtensils,
      ...stageUtensils
    ];

  const cleanedUtensils = utensils
    .filter((utensil) => typeof utensil === 'string')
    .map((utensil) => utensil.trim().replace(/\s+/g, ' '))
    .filter(Boolean);
  const panUtensils = new Set(
    cleanedUtensils
      .map(normalizeUtensilName)
      .filter((name) => ['panela', 'panelas', 'panela grande', 'panela para refogado', 'panela para banho-maria'].includes(name))
  );
  const recipeUsesMultiplePans = panUtensils.size > 1 || panUtensils.has('panelas');
  const formUtensilNames = new Set(
    cleanedUtensils
      .map(normalizeUtensilName)
      .filter((name) => ['forma', 'formas', 'forma para bolo', 'forma para brownie', 'forma de pudim'].includes(name))
  );
  const recipeUsesMultipleForms = formUtensilNames.size > 1 || formUtensilNames.has('formas');
  const seenUtensils = new Set();

  return cleanedUtensils.reduce((uniqueUtensils, label) => {
    const normalizedName = normalizeUtensilName(label);
    const displayName = utensilDisplayNames[normalizedName] || label;
    const standardizedName = displayName === 'Panela' && recipeUsesMultiplePans
      ? 'Panelas'
      : displayName === 'Forma' && recipeUsesMultipleForms
        ? 'Formas'
        : displayName;
    const standardizedKey = normalizeUtensilName(standardizedName);

    if (!seenUtensils.has(standardizedKey)) {
      seenUtensils.add(standardizedKey);
      uniqueUtensils.push(standardizedName);
    }

    return uniqueUtensils;
  }, []);
}

function updateRecipeSeo(recipe) {
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    descriptionMeta.content = recipe.description;
  }

  document.title = `${recipe.title} | Bora na Cozinha!`;
  const canonicalUrl = new URL(`receitas/${encodeURIComponent(recipe.id)}/`, document.baseURI);
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.rel = 'canonical';
    document.head.append(canonicalLink);
  }
  canonicalLink.href = canonicalUrl.href;

  const socialMetadata = {
    'meta[property="og:title"]': recipe.title,
    'meta[property="og:description"]': recipe.description,
    'meta[property="og:url"]': canonicalUrl.href,
    'meta[property="og:image"]': new URL(recipe.image, document.baseURI).href,
    'meta[name="twitter:title"]': recipe.title,
    'meta[name="twitter:description"]': recipe.description,
    'meta[name="twitter:image"]': new URL(recipe.image, document.baseURI).href
  };
  Object.entries(socialMetadata).forEach(([selector, content]) => {
    const meta = document.querySelector(selector);
    if (meta) {
      meta.content = content;
    }
  });

  const stages = Array.isArray(recipe.stages) ? recipe.stages : null;
  const prepGroups = Array.isArray(recipe.preparationGroups) && recipe.preparationGroups.length ? recipe.preparationGroups : null;
  const recipeInstructions = prepGroups
    ? prepGroups.map((group) => ({
        '@type': 'HowToSection',
        name: group.name,
        itemListElement: group.instructions.map((text, index) => ({ '@type': 'HowToStep', position: index + 1, text }))
      }))
    : stages
    ? stages.map((stage) => ({
      '@type': 'HowToSection',
      name: stage.name,
      itemListElement: stage.instructions.map((text, index) => ({
        '@type': 'HowToStep',
        position: index + 1,
        text
      }))
    }))
    : recipe.instructions.map((text, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      text
    }));
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    image: new URL(recipe.image, document.baseURI).href,
    recipeCategory: recipe.category,
    recipeCuisine: recipe.cuisine || undefined,
    recipeYield: recipe.yield,
    keywords: [...recipe.keywords, ...recipe.tags].join(', '),
    recipeIngredient: getRecipeIngredients(recipe),
    recipeInstructions
  };

  if (recipe.prepTime) {
    structuredData.prepTime = recipe.prepTime;
  }
  if (recipe.cookTime) {
    structuredData.cookTime = recipe.cookTime;
  }
  if (recipe.totalTime) {
    structuredData.totalTime = recipe.totalTime;
  }

  let jsonLd = document.querySelector('script[data-recipe-json-ld]');
  if (!jsonLd) {
    jsonLd = document.createElement('script');
    jsonLd.type = 'application/ld+json';
    jsonLd.dataset.recipeJsonLd = 'true';
    document.head.append(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(structuredData);
}

function renderRecipePage() {
  const legacyRecipeId = new URLSearchParams(window.location.search).get('id');
  const staticRecipePath = window.location.pathname.match(/(?:^|\/)receitas\/([^/]+)\/?$/);
  const staticRecipeId = staticRecipePath ? decodeURIComponent(staticRecipePath[1]) : '';
  const recipeId = legacyRecipeId || staticRecipeId;
  const recipe = recipeId
    ? recipeData.find((item) => item.id === recipeId)
    : recipeData[0];

  const image = document.querySelector('[data-recipe-image]');
  const title = document.querySelector('[data-recipe-name]');
  const category = document.querySelector('[data-recipe-category]');
  const description = document.querySelector('[data-recipe-description]');
  const time = document.querySelector('[data-recipe-time]');
  const yieldField = document.querySelector('[data-recipe-yield]');
  const difficulty = document.querySelector('[data-recipe-difficulty]');
  const breadcrumb = document.querySelector('[data-breadcrumb-current]');

  const displayTime = getRecipeTimeDisplay(recipe);
  const ingredients = document.querySelector('[data-ingredients]');
  const utensilsPanel = document.querySelector('[data-utensils-panel]');
  const utensils = document.querySelector('[data-utensils]');
  const instructions = document.querySelector('[data-instructions]');
  const tips = document.querySelector('[data-tips]');
  const tipsPanel = tips?.closest('[data-tips-panel]') || tips?.closest('aside');
  const related = document.querySelector('[data-related-recipes]');

  if (!recipe) {
    document.title = 'Receita não encontrada | Bora na Cozinha!';
    if (title) title.textContent = 'Receita não encontrada';
    if (description) {
      description.textContent = 'Não encontramos essa receita. Volte para os destaques e escolha outra opção.';
      description.setAttribute('role', 'alert');
    }
    document.querySelector('link[rel="canonical"]')?.remove();
    return;
  }

  if (!staticRecipePath) {
    window.location.replace(getRecipePageUrl(recipe.id));
    return;
  }

  updateRecipeSeo(recipe);
  if (image) image.src = recipe.image;
  if (image) image.alt = recipe.title;
  if (title) title.textContent = recipe.title;
  if (category) category.textContent = recipe.category;
  if (description) description.textContent = recipe.description;
  if (time) {
    if (displayTime) {
      time.textContent = displayTime;
    } else {
      time.closest('li')?.remove();
    }
  }
  if (yieldField) yieldField.textContent = recipe.yield;
  if (difficulty) difficulty.textContent = recipe.difficulty;
  if (breadcrumb) breadcrumb.textContent = recipe.title;

  if (ingredients) {
    const recipeIngredients = getRecipeIngredients(recipe);
    ingredients.innerHTML = Array.isArray(recipe.ingredientGroups) && recipe.ingredientGroups.length > 0
      ? recipe.ingredientGroups.map((group) => `
          <li class="recipe-stage-heading"><h3>${escapeHtml(group.name)}</h3></li>
          ${group.ingredients.map((item) => `<li><label class="ingredient-item"><input type="checkbox" /><span>${escapeHtml(item)}</span></label></li>`).join('')}
        `).join('')
      : Array.isArray(recipe.stages)
      ? recipe.stages.map((stage) => `
          <li class="recipe-stage-heading"><h3>${stage.name}</h3></li>
          ${stage.ingredients.map((item) => `<li><label class="ingredient-item"><input type="checkbox" /><span>${item}</span></label></li>`).join('')}
        `).join('')
      : recipeIngredients
        .map((item) => `<li><label class="ingredient-item"><input type="checkbox" /><span>${item}</span></label></li>`)
        .join('');

    const progress = document.querySelector('[data-ingredient-progress]');
    const progressLabel = document.querySelector('[data-ingredient-progress-label]');
    const progressFill = document.querySelector('[data-ingredient-progress-fill]');
    const completionMark = document.querySelector('[data-ingredient-complete]');
    const updateIngredientProgress = () => {
      const checkedCount = ingredients.querySelectorAll('input[type="checkbox"]:checked').length;
      const totalIngredients = recipeIngredients.length;
      const percentage = totalIngredients === 0 ? 0 : Math.round((checkedCount / totalIngredients) * 100);

      if (progress) {
        progress.setAttribute('aria-valuenow', String(percentage));
      }
      if (progressLabel) progressLabel.textContent = `${percentage}% concluído`;
      if (progressFill) progressFill.style.width = `${percentage}%`;
      if (completionMark) completionMark.hidden = percentage !== 100;
    };

    ingredients.addEventListener('change', updateIngredientProgress);
    updateIngredientProgress();
  }

  if (utensilsPanel && utensils) {
    const recipeUtensils = getRecipeUtensils(recipe);

    if (recipeUtensils.length > 0) {
      const list = document.createElement('ul');
      list.className = 'utensils-items';

      recipeUtensils.forEach((utensil) => {
        const item = document.createElement('li');
        item.className = 'utensil-card';

        const normalizedName = normalizeUtensilName(utensil);
        const imageKey = utensilImageAliases[normalizedName] || normalizedName;
        const imageSource = utensilImages[imageKey];
        const image = document.createElement(imageSource ? 'img' : 'span');
        image.className = 'utensil-card__image';
        image.setAttribute('aria-hidden', 'true');

        if (imageSource) {
          image.src = imageSource;
          image.alt = '';
          image.loading = 'lazy';
          image.decoding = 'async';
          image.addEventListener('error', () => {
            const placeholder = document.createElement('span');
            placeholder.className = 'utensil-card__image';
            placeholder.setAttribute('aria-hidden', 'true');
            image.replaceWith(placeholder);
          }, { once: true });
        }

        const label = document.createElement('span');
        label.textContent = utensil;

        item.append(image, label);
        list.append(item);
      });

      utensils.replaceChildren(list);
      utensilsPanel.hidden = false;
    } else {
      utensils.replaceChildren();
      utensilsPanel.hidden = true;
    }
  }

  if (instructions) {
    const prepGroups = Array.isArray(recipe.preparationGroups) && recipe.preparationGroups.length ? recipe.preparationGroups : null;
    instructions.innerHTML = prepGroups
      ? prepGroups.map((group) => `
          <li class="instruction-stage"><h3>${escapeHtml(group.name)}</h3>
            <ol class="instruction-stage-steps">${group.instructions.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
          </li>`).join('')
      : Array.isArray(recipe.stages)
      ? recipe.stages.map((stage) => `
          <li class="instruction-stage">
            <h3>${stage.name}</h3>
            <ol class="instruction-stage-steps">
              ${stage.instructions.map((step) => `<li>${step}</li>`).join('')}
            </ol>
          </li>
        `).join('')
      : recipe.instructions.map((step) => `<li>${step}</li>`).join('');
  }

  if (tips) {
    tips.innerHTML = recipe.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join('');
    if (tipsPanel) tipsPanel.hidden = recipe.tips.length === 0;
  }

  const recipeTags = Array.isArray(recipe.tags) ? recipe.tags : [];
  const relatedRecipes = recipeData
    .filter((item) => item.id !== recipe.id)
    .map((item) => {
      const itemTags = Array.isArray(item.tags) ? item.tags : [];
      return {
        recipe: item,
        sameCategory: item.category === recipe.category,
        sharedTagCount: itemTags.filter((tag) => recipeTags.includes(tag)).length
      };
    })
    .sort(
      (a, b) =>
        Number(b.sameCategory) - Number(a.sameCategory) ||
        b.sharedTagCount - a.sharedTagCount
    )
    .slice(0, 3)
    .map(({ recipe: item }) => item);

  if (related && !document.body.hasAttribute('data-static-recipe-page')) {
    related.innerHTML = relatedRecipes
      .map((item) => {
        const itemTime = getRecipeTimeDisplay(item);

        return `
          <article class="recipe-card">
            <a href="${getRecipePageUrl(item.id)}" class="recipe-card__link" aria-label="Abrir receita de ${item.title}">
              <div class="recipe-card__media">
                <img src="${item.image}" alt="${item.title}" loading="lazy" />
              </div>
              <div class="recipe-card__body">
                <div class="recipe-card__topline">
                  <span class="recipe-card__category">${item.category}</span>
                  ${itemTime ? `<span class="recipe-card__time">${itemTime}</span>` : ''}
                </div>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
                <div class="recipe-card__meta">
                  <span>${item.yield}</span>
                  <span>${item.difficulty}</span>
                  <span class="recipe-card__cta" aria-hidden="true">→</span>
                </div>
              </div>
            </a>
          </article>
        `;
      })
      .join('');
  }
}

function updateRecipeCount() {
  document.querySelectorAll('[data-recipe-count]').forEach((node) => {
    node.textContent = String(recipeData.length);
  });
}

function validateRecipeCatalog(catalog) {
  const errors = [];
  const warnings = [];
  const ids = new Set();

  if (!Array.isArray(catalog) || catalog.length === 0) {
    return { errors: ['O catálogo deve ser uma lista não vazia.'], warnings };
  }

  catalog.forEach((recipe, index) => {
    const location = `Receita ${index + 1}`;

    if (!recipe || typeof recipe !== 'object' || Array.isArray(recipe)) {
      errors.push(`${location}: registro inválido.`);
      return;
    }

    ['id', 'title', 'category', 'description', 'image', 'yield', 'difficulty'].forEach((field) => {
      if (typeof recipe[field] !== 'string' || recipe[field].trim() === '') {
        errors.push(`${location}: campo obrigatório "${field}" ausente ou inválido.`);
      }
    });

    if (recipe.time !== null && recipe.time !== undefined && typeof recipe.time !== 'string') {
      errors.push(`${location}: campo "time" deve ser string, null ou undefined.`);
    }

    if (typeof recipe.id === 'string') {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(recipe.id)) {
        errors.push(`${location}: ID deve usar letras minúsculas, números e hífens.`);
      }
      if (ids.has(recipe.id)) {
        errors.push(`${location}: ID duplicado "${recipe.id}".`);
      }
      ids.add(recipe.id);
    }

    if (!Array.isArray(recipe.keywords) || !Array.isArray(recipe.tags) || !Array.isArray(recipe.tips) ||
        [recipe.keywords, recipe.tags, recipe.tips].some((values) =>
          !Array.isArray(values) || values.some((value) => typeof value !== 'string' || value.trim() === '')
        )) {
      errors.push(`${location}: keywords, tags e tips devem ser listas.`);
    }

    const stages = Array.isArray(recipe.stages) ? recipe.stages : null;
    const ingredients = stages
      ? stages.flatMap((stage) => Array.isArray(stage.ingredients) ? stage.ingredients : [])
      : recipe.ingredients;
    const instructions = stages
      ? stages.flatMap((stage) => Array.isArray(stage.instructions) ? stage.instructions : [])
      : recipe.instructions;
    const utensils = stages
      ? stages.flatMap((stage) => Array.isArray(stage.utensils) ? stage.utensils : [])
      : recipe.utensils;

    if (!Array.isArray(ingredients) || ingredients.length === 0) {
      errors.push(`${location}: ingredientes ausentes ou inválidos.`);
    } else if (ingredients.some((item) => typeof item !== 'string' || item.trim() === '')) {
      errors.push(`${location}: há ingrediente vazio ou inválido.`);
    } else if (ingredients.some((item) => !/\d|a gosto|opcional/i.test(item))) {
      warnings.push(`${location}: confira se todos os ingredientes têm quantidade ou indicação de uso a gosto/opcional.`);
    }

    if (!Array.isArray(instructions) || instructions.length === 0 ||
        instructions.some((item) => typeof item !== 'string' || item.trim() === '')) {
      errors.push(`${location}: modo de preparo ausente ou inválido.`);
    }
    if (!Array.isArray(utensils) || utensils.length === 0 ||
        utensils.some((item) => typeof item !== 'string' || item.trim() === '')) {
      errors.push(`${location}: utensílios ausentes ou inválidos.`);
    }
    if (stages && stages.some((stage) =>
      typeof stage.name !== 'string' || stage.name.trim() === '' ||
      !Array.isArray(stage.ingredients) || stage.ingredients.length === 0 ||
      !Array.isArray(stage.instructions) || stage.instructions.length === 0 ||
      !Array.isArray(stage.utensils)
    )) {
      errors.push(`${location}: etapa sem nome, ingredientes ou instruções válidos.`);
    }
    ['prepTime', 'cookTime', 'totalTime'].forEach((field) => {
      if (recipe[field] !== null && recipe[field] !== undefined &&
          (typeof recipe[field] !== 'string' ||
            !/^P(?=\d|T)(?:\d+Y)?(?:\d+M)?(?:\d+W)?(?:\d+D)?(?:T(?:\d+H)?(?:\d+M)?(?:\d+(?:\.\d+)?S)?)?$/.test(recipe[field]))) {
        warnings.push(`${location}: "${field}" deve usar duração ISO 8601 ou null.`);
      }
    });
  });

  return { errors, warnings };
}

function showRecipeCatalogError() {
  const message = 'Não foi possível carregar as receitas. Verifique sua conexão e tente novamente.';
  const recipeGrid = document.querySelector('[data-recipe-grid="featured"]');
  const recipeTitle = document.querySelector('[data-recipe-name]');
  const errorMessage = document.createElement('p');
  errorMessage.className = 'recipe-search__empty';
  errorMessage.setAttribute('role', 'alert');
  errorMessage.textContent = message;

  if (recipeGrid) {
    recipeGrid.replaceChildren(errorMessage);
  } else if (recipeTitle) {
    if (document.body.hasAttribute('data-static-recipe-page')) {
      document.querySelector('.recipe-summary')?.prepend(errorMessage);
      return;
    }

    recipeTitle.textContent = 'Receita indisponível';
    const description = document.querySelector('[data-recipe-description]');
    if (description) {
      description.textContent = message;
      description.setAttribute('role', 'alert');
    }
  }
}

function getPurchaseOptionLabel(link) {
  const storeName = link.dataset.store?.trim();
  if (storeName) {
    return storeName;
  }

  const hostname = new URL(link.href, document.baseURI).hostname.toLowerCase().replace(/^www\./, '');
  if (hostname === 'meli.la' || hostname === 'mercadolivre.com.br' || hostname.endsWith('.mercadolivre.com.br')) {
    return 'Mercado Livre';
  }

  return hostname || 'Loja parceira';
}

function setupProductPurchaseMenus() {
  const cards = Array.from(document.querySelectorAll('.product-card'));
  const menus = [];

  cards.forEach((card, cardIndex) => {
    const body = card.querySelector('.product-card__body');
    const links = body
      ? Array.from(body.children).filter((child) => child.matches('a.btn[href]'))
      : [];

    if (!body || links.length === 0 || card.dataset.purchaseMenuReady === 'true') {
      return;
    }

    const purchaseMenu = document.createElement('div');
    purchaseMenu.className = 'product-purchase';
    purchaseMenu.dataset.purchaseMenu = '';

    const menuId = `product-purchase-options-${cardIndex + 1}`;
    const toggle = document.createElement('button');
    toggle.className = 'btn btn-primary product-purchase__toggle';
    toggle.type = 'button';
    toggle.textContent = 'Compra';
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-haspopup', 'true');
    toggle.setAttribute('aria-controls', menuId);
    toggle.dataset.purchaseToggle = '';

    const panel = document.createElement('div');
    panel.className = 'product-purchase__menu';
    panel.id = menuId;
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'Opções de compra');
    panel.setAttribute('aria-hidden', 'true');

    const header = document.createElement('div');
    header.className = 'product-purchase__menu-header';

    const heading = document.createElement('span');
    heading.textContent = 'Escolha um Link';

    const closeButton = document.createElement('button');
    closeButton.className = 'product-purchase__close';
    closeButton.type = 'button';
    closeButton.textContent = '×';
    closeButton.setAttribute('aria-label', 'Fechar opções de compra');
    closeButton.dataset.purchaseClose = '';

    header.append(heading, closeButton);

    const options = document.createElement('div');
    options.className = 'product-purchase__options';

    links.forEach((link) => {
      const option = document.createElement('a');
      option.className = 'product-purchase__option';
      option.setAttribute('href', link.getAttribute('href'));
      option.target = '_blank';
      option.rel = Array.from(new Set([
        ...(link.rel || '').split(/\s+/),
        'sponsored',
        'noopener',
        'noreferrer'
      ].filter(Boolean))).join(' ');
      option.dataset.purchaseOption = '';

      const store = document.createElement('span');
      store.className = 'product-purchase__store';

      const storeIconUrl = link.dataset.storeIcon?.trim();
      if (storeIconUrl) {
        const storeIcon = document.createElement('img');
        storeIcon.className = 'product-purchase__store-icon';
        storeIcon.src = storeIconUrl;
        storeIcon.alt = '';
        storeIcon.loading = 'lazy';
        storeIcon.setAttribute('aria-hidden', 'true');
        storeIcon.addEventListener('error', () => storeIcon.remove(), { once: true });
        store.append(storeIcon);
      }

      const storeName = document.createElement('span');
      storeName.className = 'product-purchase__store-name';
      storeName.textContent = getPurchaseOptionLabel(link);
      store.append(storeName);

      const externalIcon = document.createElement('span');
      externalIcon.className = 'product-purchase__external-icon';
      externalIcon.setAttribute('aria-hidden', 'true');
      externalIcon.textContent = '↗';
      option.append(store, externalIcon);
      options.append(option);
    });

    panel.append(header, options);
    purchaseMenu.append(toggle, panel);
    body.insertBefore(purchaseMenu, links[0]);
    links.forEach((link) => link.remove());
    card.dataset.purchaseMenuReady = 'true';
    menus.push(purchaseMenu);
  });

  if (menus.length === 0) {
    return;
  }

  let openMenu = null;

  const closeMenu = (menu, restoreFocus = false) => {
    if (!menu) {
      return;
    }

    menu.classList.remove('is-open');
    menu.querySelector('[data-purchase-toggle]')?.setAttribute('aria-expanded', 'false');
    menu.querySelector('.product-purchase__menu')?.setAttribute('aria-hidden', 'true');
    menu.closest('.product-card')?.classList.remove('is-purchase-open');

    if (openMenu === menu) {
      openMenu = null;
    }

    if (restoreFocus) {
      menu.querySelector('[data-purchase-toggle]')?.focus();
    }
  };

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) {
      return;
    }

    const closeButton = target.closest('[data-purchase-close]');
    if (closeButton) {
      closeMenu(closeButton.closest('[data-purchase-menu]'), true);
      return;
    }

    const toggle = target.closest('[data-purchase-toggle]');
    if (toggle) {
      const menu = toggle.closest('[data-purchase-menu]');
      if (!menu) {
        return;
      }

      if (openMenu === menu) {
        closeMenu(menu);
        return;
      }

      closeMenu(openMenu);
      const panel = menu.querySelector('.product-purchase__menu');
      const toggleBounds = toggle.getBoundingClientRect();
      const spaceBelow = window.innerHeight - toggleBounds.bottom;
      const spaceAbove = toggleBounds.top;
      const shouldOpenAbove = spaceBelow < panel.offsetHeight + 8 && spaceAbove > spaceBelow;

      menu.classList.toggle('is-above', shouldOpenAbove);
      openMenu = menu;
      menu.classList.add('is-open');
      menu.querySelector('[data-purchase-toggle]')?.setAttribute('aria-expanded', 'true');
      menu.querySelector('.product-purchase__menu')?.setAttribute('aria-hidden', 'false');
      menu.closest('.product-card')?.classList.add('is-purchase-open');
      return;
    }

    const option = target.closest('[data-purchase-option]');
    if (option) {
      closeMenu(option.closest('[data-purchase-menu]'));
      return;
    }

    if (openMenu && !openMenu.contains(target)) {
      closeMenu(openMenu);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && openMenu) {
      event.preventDefault();
      closeMenu(openMenu, true);
    }
  });
}

async function initPage() {
  setupNavigation();
  setupCategoryCarousel();
  setupSmoothScroll();
  setupProductCategoryNavigation();
  setupProductPurchaseMenus();

  try {
    const staticRecipeData = document.querySelector('[data-static-recipe-data]');
    let catalog;
    if (staticRecipeData) {
      catalog = [JSON.parse(staticRecipeData.textContent)];
    } else {
      const response = await fetch('data/recipes.json');
      if (!response.ok) {
        throw new Error(`Falha ao carregar o catálogo de receitas (${response.status}).`);
      }
      catalog = await response.json();
    }

    const validation = validateRecipeCatalog(catalog);
    if (validation.errors.length > 0) {
      throw new Error(`Catálogo inválido: ${validation.errors.join(' ')}`);
    }
    validation.warnings.forEach((warning) => console.warn(`[Validação de receitas] ${warning}`));
    recipeData = catalog;
  } catch (error) {
    console.error('Não foi possível inicializar o catálogo de receitas.', error);
    showRecipeCatalogError();
    return;
  }

  updateRecipeCount();

  if (document.querySelector('[data-recipe-grid="featured"]')) {
    initHomePage();
  }

  if (document.querySelector('[data-recipe-image]')) {
    renderRecipePage();
  }

  setupRecipeSearch();
}

document.addEventListener('DOMContentLoaded', initPage, { once: true });
