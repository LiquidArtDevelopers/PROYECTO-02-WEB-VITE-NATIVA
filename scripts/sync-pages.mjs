import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defaultLocale, locales, pages, routeTree, siteBrand } from './site-map.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const localeDefinitions = locales?.length ? locales : [{ code: defaultLocale, label: defaultLocale.toUpperCase() }];
const localeCodes = localeDefinitions.map((locale) => locale.code);

const routeVisuals = {
  home: {
    heroImage: '/media/workshop/workshop-2.avif',
    homeShowcase: [
      {
        tag: 'NUEVO',
        title: 'Bicicletas de carretera',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis ultricies sem eu tristique semper.',
        image: '/media/road/road-2.avif',
        href: '/servicios/venta-bicicletas/bicicletas-carretera/'
      },
      {
        tag: 'TALLER',
        title: 'Reparacion integral',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean placerat augue id arcu porttitor tempor.',
        image: '/media/workshop/workshop-4.avif',
        href: '/servicios/reparacion-bicicletas/reparacion-integral/'
      },
      {
        tag: 'SELECCION',
        title: 'Segunda mano revisada',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras non ex elementum, pretium erat in, faucibus dolor.',
        image: '/media/mountain/mountain-2.avif',
        href: '/servicios/venta-bicicletas/bicicletas-segunda-mano/'
      }
    ],
    gallery: [
      {
        image: '/media/kids/kids-2.avif',
        alt: 'Bicicletas infantiles en zona de exposicion',
        caption: 'Espacio comercial con seleccion activa para cada tipo de ciclista.'
      },
      {
        image: '/media/material/material-2.avif',
        alt: 'Zona de venta con bicicletas y accesorios',
        caption: 'Modelos en tienda con stock en rotacion para carretera y montana.'
      }
    ]
  },
  about: {
    heroImage: '/media/workshop/workshop-1.avif',
    gallery: [
      {
        image: '/media/road/road-1.avif',
        alt: 'Detalle de bicicleta lista para entrega',
        caption: 'Preparacion tecnica final antes de cada salida de tienda.'
      },
      {
        image: '/media/kids/kids-3.avif',
        alt: 'Atencion a familias en zona infantil',
        caption: 'Asesoramiento presencial para elegir talla y configuracion.'
      }
    ]
  },
  contact: {
    heroImage: '/media/workshop/workshop-3.avif',
    gallery: [
      {
        image: '/media/workshop/workshop-2.avif',
        alt: 'Mostrador de atencion para consultas',
        caption: 'Canal directo para presupuestos, reservas y seguimiento de taller.'
      },
      {
        image: '/media/workshop/workshop-4.avif',
        alt: 'Proceso de recepcion en taller',
        caption: 'Entrada organizada con checklist de estado y necesidades.'
      }
    ]
  },
  services: {
    heroImage: '/media/material/material-1.avif',
    gallery: [
      {
        image: '/media/road/road-4.avif',
        alt: 'Area de venta de bicicletas',
        caption: 'Venta de bicicletas con recomendacion segun uso real.'
      },
      {
        image: '/media/workshop/workshop-1.avif',
        alt: 'Zona tecnica de reparacion',
        caption: 'Taller con flujo de trabajo por prioridad y tipo de intervencion.'
      }
    ]
  },
  sales: {
    heroImage: '/media/road/road-5.avif',
    gallery: [
      {
        image: '/media/mountain/mountain-2.avif',
        alt: 'Linea de bicicletas de montana',
        caption: 'Modelos de montana para sendero, trail y rutas tecnicas.'
      },
      {
        image: '/media/kids/kids-1.avif',
        alt: 'Linea de bicicletas infantiles',
        caption: 'Opciones por altura y etapa de aprendizaje.'
      }
    ]
  },
  'road-bikes': {
    heroImage: '/media/road/road-2.avif',
    gallery: [
      {
        image: '/media/road/road-1.avif',
        alt: 'Vista lateral de bicicleta de carretera',
        caption: 'Cuadros ligeros y geometrias pensadas para eficiencia de pedaleo.'
      },
      {
        image: '/media/road/road-3.avif',
        alt: 'Detalle de componentes de carretera',
        caption: 'Montajes orientados a fiabilidad y respuesta en tiradas largas.'
      }
    ]
  },
  'mountain-bikes': {
    heroImage: '/media/mountain/mountain-1.avif',
    gallery: [
      {
        image: '/media/mountain/mountain-3.avif',
        alt: 'Bicicleta de montana en perfil lateral',
        caption: 'Geometrias estables para subir y bajar con confianza.'
      },
      {
        image: '/media/mountain/mountain-4.avif',
        alt: 'Componentes MTB para uso tecnico',
        caption: 'Transmision y frenada adaptadas a terreno exigente.'
      }
    ]
  },
  'kids-bikes': {
    heroImage: '/media/kids/kids-1.avif',
    gallery: [
      {
        image: '/media/kids/kids-2.avif',
        alt: 'Zona de bicicletas infantiles por talla',
        caption: 'Opciones por altura y etapa de aprendizaje.'
      },
      {
        image: '/media/kids/kids-4.avif',
        alt: 'Exposicion de modelos compactos',
        caption: 'Bicicletas manejables y seguras para primeros recorridos.'
      }
    ]
  },
  'used-bikes': {
    heroImage: '/media/material/material-2.avif',
    gallery: [
      {
        image: '/media/road/road-5.avif',
        alt: 'Bicicletas revisadas en exposicion',
        caption: 'Segunda mano con control tecnico previo de entrega.'
      },
      {
        image: '/media/workshop/workshop-2.avif',
        alt: 'Zona de reacondicionamiento en taller',
        caption: 'Inventario rotativo con trazabilidad de revisiones.'
      }
    ]
  },
  repair: {
    heroImage: '/media/workshop/workshop-2.avif',
    gallery: [
      {
        image: '/media/workshop/workshop-1.avif',
        alt: 'Bicicleta en bancada de revision',
        caption: 'Diagnostico por subsistemas para intervenciones precisas.'
      },
      {
        image: '/media/workshop/workshop-4.avif',
        alt: 'Bicicleta ajustada tras pasar por taller',
        caption: 'Entrega final con pruebas funcionales y ajuste fino.'
      }
    ]
  },
  'integral-repair': {
    heroImage: '/media/workshop/workshop-3.avif',
    gallery: [
      {
        image: '/media/workshop/workshop-2.avif',
        alt: 'Proceso de reparacion integral',
        caption: 'Trabajo completo sobre seguridad, desgaste y rendimiento.'
      },
      {
        image: '/media/workshop/workshop-1.avif',
        alt: 'Entrega de bicicleta tras reparacion integral',
        caption: 'Ajuste de precision y prueba previa antes de salir a ruta.'
      }
    ]
  },
  'tune-up': {
    heroImage: '/media/workshop/workshop-4.avif',
    gallery: [
      {
        image: '/media/workshop/workshop-3.avif',
        alt: 'Entrada de bicicletas para puesta a punto',
        caption: 'Servicio agil para mantener frenos, cambios y seguridad al dia.'
      },
      {
        image: '/media/workshop/workshop-2.avif',
        alt: 'Ajuste de transmision en banco de trabajo',
        caption: 'Calibracion de cambios y rodadura para uso diario.'
      }
    ]
  },
  faq: {
    heroImage: '/media/material/material-1.avif',
    gallery: [
      {
        image: '/media/kids/kids-3.avif',
        alt: 'Panel informativo en tienda',
        caption: 'Respuestas claras para compra, mantenimiento y reparacion.'
      },
      {
        image: '/media/workshop/workshop-1.avif',
        alt: 'Atencion personalizada en mostrador',
        caption: 'Equipo disponible para resolver dudas antes de contratar.'
      }
    ]
  }
};

const salesInventoryByRouteId = {
  'road-bikes': {
    title: 'Bicis de carretera en venta',
    items: [
      { name: 'Aero Carbon 7', details: 'Lorem ipsum dolor sit amet, talla S-M-L, grupo 12v.', image: '/media/road/road-4.avif' },
      { name: 'Gran Fondo 4', details: 'Lorem ipsum dolor sit amet, geometria endurance, freno disco.', image: '/media/road/road-5.avif' },
      { name: 'Race Sprint 6', details: 'Lorem ipsum dolor sit amet, cuadro ligero, ruedas perfil medio.', image: '/media/road/road-7.avif' },
      { name: 'Urban Road 3', details: 'Lorem ipsum dolor sit amet, opcion urbana deportiva.', image: '/media/samples/sample-road.avif' },
      { name: 'All Day 5', details: 'Lorem ipsum dolor sit amet, comodidad para tiradas largas.', image: '/media/material/material-2.avif' },
      { name: 'Performance 8', details: 'Lorem ipsum dolor sit amet, orientada a rendimiento.', image: '/media/workshop/workshop-2.avif' }
    ]
  },
  'mountain-bikes': {
    title: 'Bicis de montana en venta',
    items: [
      { name: 'Trail Core 5', details: 'Lorem ipsum dolor sit amet, ruedas 29 y suspension delantera.', image: '/media/mountain/mountain-2.avif' },
      { name: 'Enduro Flex 7', details: 'Lorem ipsum dolor sit amet, cuadro reforzado para terreno tecnico.', image: '/media/samples/sample-mountain.avif' },
      { name: 'XCountry 4', details: 'Lorem ipsum dolor sit amet, ligera y reactiva para subida.', image: '/media/workshop/workshop-1.avif' },
      { name: 'Mountain Tour 6', details: 'Lorem ipsum dolor sit amet, comoda para rutas largas.', image: '/media/workshop/workshop-3.avif' },
      { name: 'Pathfinder 3', details: 'Lorem ipsum dolor sit amet, opcion versatil de entrada.', image: '/media/material/material-1.avif' },
      { name: 'Pro Ridge 8', details: 'Lorem ipsum dolor sit amet, montaje premium y freno potente.', image: '/media/material/material-2.avif' }
    ]
  }
};

const backgroundImageByRouteId = {
  home: '/images/venta-material/venta-material-1.avif',
  about: '/images/bicis-carretera/bici-carretera-2.avif',
  contact: '/images/taller-bicis/taller-bicicletas.avif',
  services: '/images/venta-material/venta-material-2.avif',
  sales: '/images/bicis-carretera/bici-carretera-4.avif',
  'road-bikes': '/images/bicicletas-infantiles/bicis-infantiles.avif',
  'mountain-bikes': '/images/bicicletas-infantiles/bicis-infantiles-2.avif',
  'kids-bikes': '/images/bicicletas-infantiles/bicis-infantiles-3.avif',
  'used-bikes': '/images/bicis-montana/bici-montaña-1.avif',
  repair: '/images/taller-bicis/taller-bicicletas-3.avif',
  'integral-repair': '/images/taller-bicis/taller-bicicletas-4.avif',
  'tune-up': '/images/taller-bicis/taller-bicicletas.avif',
  faq: '/images/bicicletas-infantiles/bicis-infantiles-4.avif'
};

function normalizePath(value) {
  if (!value) {
    return '/';
  }

  let normalized = value.startsWith('/') ? value : `/${value}`;

  if (normalized !== '/' && !normalized.endsWith('/')) {
    normalized = `${normalized}/`;
  }

  return normalized;
}

function getNodePath(node, locale) {
  const rawPaths = node.paths ?? {};
  const localePath = rawPaths[locale] ?? rawPaths[defaultLocale] ?? Object.values(rawPaths)[0];
  return normalizePath(localePath);
}

function getNodeLabel(node, locale) {
  if (typeof node.label === 'string') {
    return node.label;
  }

  const labels = node.label ?? {};
  return labels[locale] ?? labels[defaultLocale] ?? Object.values(labels)[0] ?? node.id;
}

function flattenBaseRoutes(nodes, bucket = []) {
  for (const node of nodes) {
    const paths = {};

    for (const localeCode of localeCodes) {
      paths[localeCode] = getNodePath(node, localeCode);
    }

    bucket.push({
      id: node.id,
      paths,
      children: node.children ?? []
    });

    if (node.children?.length) {
      flattenBaseRoutes(node.children, bucket);
    }
  }

  return bucket;
}

function localizeTree(nodes, locale) {
  return nodes.map((node) => ({
    id: node.id,
    path: getNodePath(node, locale),
    label: getNodeLabel(node, locale),
    children: localizeTree(node.children ?? [], locale)
  }));
}

function flattenLocalizedRoutes(nodes, bucket = []) {
  for (const node of nodes) {
    bucket.push({ id: node.id, path: normalizePath(node.path), label: node.label, children: node.children ?? [] });

    if (node.children?.length) {
      flattenLocalizedRoutes(node.children, bucket);
    }
  }

  return bucket;
}

function findTrail(nodes, targetPath, trail = []) {
  for (const node of nodes) {
    const normalizedNode = { ...node, path: normalizePath(node.path), children: node.children ?? [] };
    const nextTrail = [...trail, normalizedNode];

    if (normalizedNode.path === targetPath) {
      return nextTrail;
    }

    if (normalizedNode.children.length) {
      const nested = findTrail(normalizedNode.children, targetPath, nextTrail);
      if (nested) {
        return nested;
      }
    }
  }

  return null;
}

function findNode(nodes, targetPath) {
  for (const node of nodes) {
    const normalizedNode = { ...node, path: normalizePath(node.path), children: node.children ?? [] };

    if (normalizedNode.path === targetPath) {
      return normalizedNode;
    }

    if (normalizedNode.children.length) {
      const nested = findNode(normalizedNode.children, targetPath);
      if (nested) {
        return nested;
      }
    }
  }

  return null;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function trimLead(value, length = 130) {
  if (value.length <= length) {
    return value;
  }

  return `${value.slice(0, length - 1).trimEnd()}...`;
}

function isCurrentPath(currentPath, nodePath) {
  return currentPath === nodePath;
}

function isAncestorPath(currentPath, nodePath) {
  if (nodePath === '/') {
    return false;
  }

  return currentPath.startsWith(nodePath) && currentPath !== nodePath;
}

function resolveRouteHref(href, routeIdByDefaultPath, routePathById) {
  if (!href || !href.startsWith('/')) {
    return href;
  }

  const routeId = routeIdByDefaultPath.get(normalizePath(href));
  if (!routeId) {
    return normalizePath(href);
  }

  return routePathById.get(routeId) ?? normalizePath(href);
}

function resolveImageUrl(imagePath) {
  if (!imagePath) {
    return '';
  }

  if (imagePath.startsWith('/')) {
    return imagePath;
  }

  return `/images/${imagePath}`;
}

function applyRouteVisuals(routeId, page) {
  const visuals = routeVisuals[routeId];

  if (!visuals) {
    return page;
  }

  return {
    ...page,
    ...visuals,
    gallery: visuals.gallery ?? page.gallery
  };
}

function renderNav(nodes, currentPath) {
  const list = nodes
    .map((node) => {
      const normalizedPath = normalizePath(node.path);
      const currentClass = isCurrentPath(currentPath, normalizedPath) ? ' is-current' : '';
      const ancestorClass = isAncestorPath(currentPath, normalizedPath) ? ' is-ancestor' : '';
      const hasChildren = (node.children ?? []).length > 0;
      const childMarkup = hasChildren ? renderNav(node.children, currentPath) : '';

      return `
        <li class="menu-item${currentClass}${ancestorClass}">
          <a href="${escapeHtml(normalizedPath)}">${escapeHtml(node.label)}</a>
          ${childMarkup}
        </li>
      `;
    })
    .join('');

  return `<ul class="menu-level">${list}</ul>`;
}

function renderBreadcrumbs(trail) {
  if (!trail || !trail.length) {
    return '';
  }

  const items = trail
    .map((node, index) => {
      const isLast = index === trail.length - 1;
      const label = escapeHtml(node.label);

      if (isLast) {
        return `<li><span aria-current="page">${label}</span></li>`;
      }

      return `<li><a href="${escapeHtml(normalizePath(node.path))}">${label}</a></li>`;
    })
    .join('');

  return `
    <nav class="breadcrumbs" aria-label="Migas de pan">
      <ol>${items}</ol>
    </nav>
  `;
}

function renderLanguageSwitch(locale, currentRouteId, pathByLocaleAndRouteId) {
  const links = localeDefinitions
    .map((localeDefinition) => {
      const routePath = pathByLocaleAndRouteId.get(localeDefinition.code)?.get(currentRouteId);

      if (!routePath) {
        return '';
      }

      const activeClass = localeDefinition.code === locale ? ' is-active' : '';

      return `<a class="lang-switch__item${activeClass}" href="${escapeHtml(routePath)}" hreflang="${escapeHtml(localeDefinition.code)}" lang="${escapeHtml(localeDefinition.code)}">${escapeHtml(localeDefinition.label)}</a>`;
    })
    .join('');

  return `<nav class="lang-switch" aria-label="Selector de idioma">${links}</nav>`;
}

function renderCards(cards) {
  return cards
    .map(
      (card, index) => `
        <article class="feature-card" style="--delay:${index + 1}">
          <h3>${escapeHtml(card.title)}</h3>
          <p>${escapeHtml(card.text)}</p>
        </article>
      `
    )
    .join('');
}

function renderGallery(items) {
  if (!items?.length) {
    return '';
  }

  const figures = items
    .map(
      (item, index) => `
        <figure class="gallery-card" style="--delay:${index + 1}">
          <img src="${escapeHtml(resolveImageUrl(item.image))}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" />
          <figcaption>${escapeHtml(item.caption)}</figcaption>
        </figure>
      `
    )
    .join('');

  return `
    <section class="content-block">
      <h2>Recursos visuales</h2>
      <div class="gallery-grid">${figures}</div>
    </section>
  `;
}

function renderRelated({
  currentPath,
  currentPage,
  localizedTree,
  routeLabelById,
  routePathById,
  defaultPathById,
  routeIdByDefaultPath
}) {
  const currentNode = findNode(localizedTree, currentPath);
  const childRouteIds = currentNode?.children?.map((node) => node.id) ?? [];
  const fallbackRouteIds = (currentPage.relatedPaths ?? [])
    .map((routePath) => routeIdByDefaultPath.get(normalizePath(routePath)))
    .filter(Boolean);

  const relatedRouteIds = childRouteIds.length ? childRouteIds : fallbackRouteIds;

  if (!relatedRouteIds.length) {
    return '';
  }

  const links = relatedRouteIds
    .map((routeId) => {
      const localizedPath = routePathById.get(routeId);
      const sourcePath = defaultPathById.get(routeId);
      const targetPage = sourcePath ? pages[sourcePath] : null;

      if (!localizedPath || !targetPage) {
        return '';
      }

      const label = routeLabelById.get(routeId) ?? localizedPath;
      const preview = trimLead(targetPage.lead);

      return `
        <article class="related-card">
          <h3>${escapeHtml(label)}</h3>
          <p>${escapeHtml(preview)}</p>
          <a href="${escapeHtml(localizedPath)}">Entrar</a>
        </article>
      `;
    })
    .join('');

  if (!links.trim()) {
    return '';
  }

  return `
    <section class="content-block">
      <h2>Explora mas rutas</h2>
      <div class="related-grid">${links}</div>
    </section>
  `;
}

function renderForm(page) {
  if (!page.showForm) {
    return '';
  }

  return `
    <section class="content-block">
      <h2>Formulario de contacto</h2>
      <p>Formulario visual de demostracion. De momento no tiene funcionalidad de envio.</p>
      <form class="contact-form" action="#" method="post" novalidate>
        <label>
          Nombre completo
          <input type="text" name="nombre" placeholder="Tu nombre" />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="tu@email.com" />
        </label>
        <label>
          Telefono
          <input type="tel" name="telefono" placeholder="600 000 000" />
        </label>
        <label>
          Servicio que te interesa
          <select name="servicio">
            <option>Venta bicicletas</option>
            <option>Reparacion integral</option>
            <option>Puesta a punto</option>
          </select>
        </label>
        <label class="field-full">
          Mensaje
          <textarea name="mensaje" rows="5" placeholder="Cuentanos en que te ayudamos"></textarea>
        </label>
        <button type="button">Enviar (proximamente)</button>
      </form>
    </section>
  `;
}

function renderFaqs(page) {
  if (!page.faqs?.length) {
    return '';
  }

  const items = page.faqs
    .map(
      (faq) => `
        <details class="faq-item">
          <summary>${escapeHtml(faq.question)}</summary>
          <p>${escapeHtml(faq.answer)}</p>
        </details>
      `
    )
    .join('');

  return `
    <section class="content-block">
      <h2>Dudas habituales</h2>
      <div class="faq-list">${items}</div>
    </section>
  `;
}

function renderHeroStats(page) {
  if (!page.heroStats?.length) {
    return '';
  }

  const stats = page.heroStats
    .map(
      (item) => `
        <li class="hero-stat">
          <strong>${escapeHtml(item.value)}</strong>
          <span>${escapeHtml(item.label)}</span>
        </li>
      `
    )
    .join('');

  return `<ul class="hero-stats">${stats}</ul>`;
}

function renderHero(page, routeIdByDefaultPath, routePathById) {
  const statsMarkup = renderHeroStats(page);
  const primaryHref = resolveRouteHref(page.ctaPrimary.href, routeIdByDefaultPath, routePathById);
  const secondaryHref = resolveRouteHref(page.ctaSecondary.href, routeIdByDefaultPath, routePathById);

  if (page.heroVideo) {
    return `
      <section class="hero hero--video">
        <div class="hero__video-wrap" aria-hidden="true">
          <video class="hero__video" autoplay muted loop playsinline preload="metadata" poster="${escapeHtml(resolveImageUrl(page.heroImage))}">
            <source src="${escapeHtml(page.heroVideo)}" type="video/mp4" />
          </video>
          <span class="hero__video-overlay"></span>
        </div>
        <div class="hero__copy">
          <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
          <h1>${escapeHtml(page.h1)}</h1>
          <p>${escapeHtml(page.lead)}</p>
          <div class="hero__actions">
            <a class="button button--primary" href="${escapeHtml(primaryHref)}">${escapeHtml(page.ctaPrimary.label)}</a>
            <a class="button button--ghost" href="${escapeHtml(secondaryHref)}">${escapeHtml(page.ctaSecondary.label)}</a>
          </div>
          ${statsMarkup}
        </div>
      </section>
    `;
  }

  return `
    <section class="hero">
      <div class="hero__copy">
        <p class="eyebrow">${escapeHtml(page.eyebrow)}</p>
        <h1>${escapeHtml(page.h1)}</h1>
        <p>${escapeHtml(page.lead)}</p>
        <div class="hero__actions">
          <a class="button button--primary" href="${escapeHtml(primaryHref)}">${escapeHtml(page.ctaPrimary.label)}</a>
          <a class="button button--ghost" href="${escapeHtml(secondaryHref)}">${escapeHtml(page.ctaSecondary.label)}</a>
        </div>
        ${statsMarkup}
      </div>
      <figure class="hero__media">
        <img src="${escapeHtml(resolveImageUrl(page.heroImage))}" alt="${escapeHtml(page.heroAlt)}" loading="eager" decoding="async" />
      </figure>
    </section>
  `;
}

function renderHeroTicker(page) {
  if (!page.heroTicker?.length) {
    return '';
  }

  const sequence = [...page.heroTicker, ...page.heroTicker];
  const items = sequence.map((item) => `<span>${escapeHtml(item)}</span>`).join('');

  return `
    <section class="home-ticker" aria-label="Categorias destacadas">
      <div class="home-ticker__track">${items}</div>
    </section>
  `;
}

function renderHomeShowcase(page, routeIdByDefaultPath, routePathById) {
  if (!page.homeShowcase?.length) {
    return '';
  }

  const cards = page.homeShowcase
    .map(
      (item, index) => `
        <article class="home-showcase__card" style="--delay:${index + 1}">
          <figure>
            <img src="${escapeHtml(resolveImageUrl(item.image))}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />
          </figure>
          <div class="home-showcase__copy">
            <p class="home-showcase__tag">${escapeHtml(item.tag)}</p>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.text)}</p>
            <a href="${escapeHtml(resolveRouteHref(item.href, routeIdByDefaultPath, routePathById))}">Descubrir</a>
          </div>
        </article>
      `
    )
    .join('');

  return `
    <section class="home-showcase">
      <div class="home-showcase__head">
        <p>SELECCION BIZI USURBIL</p>
        <h2>Inspirado en el look de catalogo deportivo</h2>
      </div>
      <div class="home-showcase__grid">${cards}</div>
    </section>
  `;
}

function renderSalesInventory(routeId) {
  const inventory = salesInventoryByRouteId[routeId];

  if (!inventory?.items?.length) {
    return '';
  }

  const cards = inventory.items
    .map(
      (item, index) => {
        const itemImage = item.image ?? inventory.image;

        return `
        <article class="inventory-card" style="--delay:${index + 1}">
          <img src="${escapeHtml(resolveImageUrl(itemImage))}" alt="${escapeHtml(item.name)}" loading="lazy" decoding="async" />
          <div class="inventory-card__copy">
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.details)}</p>
          </div>
        </article>
      `;
      }
    )
    .join('');

  return `
    <section class="content-block">
      <h2>${escapeHtml(inventory.title)}</h2>
      <div class="inventory-grid">${cards}</div>
    </section>
  `;
}

function renderPage({
  locale,
  currentRouteId,
  currentPath,
  localizedTree,
  routePathById,
  routeLabelById,
  defaultPathById,
  routeIdByDefaultPath,
  pathByLocaleAndRouteId
}) {
  const sourcePath = defaultPathById.get(currentRouteId);
  const sourcePage = sourcePath ? pages[sourcePath] : null;
  const page = sourcePage ? applyRouteVisuals(currentRouteId, sourcePage) : null;

  if (!page) {
    throw new Error(`Falta contenido en pages para el route id ${currentRouteId}`);
  }

  const trail = findTrail(localizedTree, currentPath) ?? [];
  const bodyClasses = [page.bodyClass, currentRouteId === 'home' ? 'is-home' : '', `locale-${locale}`].filter(Boolean).join(' ');

  const navMarkup = renderNav(localizedTree, currentPath);
  const breadcrumbs = renderBreadcrumbs(trail);
  const languageSwitchMarkup = renderLanguageSwitch(locale, currentRouteId, pathByLocaleAndRouteId);
  const heroMarkup = renderHero(page, routeIdByDefaultPath, routePathById);
  const tickerMarkup = renderHeroTicker(page);
  const homeShowcaseMarkup = renderHomeShowcase(page, routeIdByDefaultPath, routePathById);
  const salesInventoryMarkup = renderSalesInventory(currentRouteId);
  const cardsMarkup = renderCards(page.cards);
  const galleryMarkup = renderGallery(page.gallery);
  const relatedMarkup = renderRelated({
    currentPath,
    currentPage: page,
    localizedTree,
    routeLabelById,
    routePathById,
    defaultPathById,
    routeIdByDefaultPath
  });
  const formMarkup = renderForm(page);
  const faqMarkup = renderFaqs(page);
  const homePath = routePathById.get('home') ?? '/';
  const pageBackground = backgroundImageByRouteId[currentRouteId] ?? '/images/venta-material/venta-material-1.avif';

  return `<!doctype html>
<html lang="${escapeHtml(locale)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${escapeHtml(page.description)}" />
    <title>${escapeHtml(page.metaTitle)}</title>
    <link rel="stylesheet" href="/src/styles/site.css" />
  </head>
  <body class="${escapeHtml(bodyClasses)}" data-route-id="${escapeHtml(currentRouteId)}" data-route="${escapeHtml(currentPath)}" data-locale="${escapeHtml(locale)}" style="--page-bg-image: url('${escapeHtml(pageBackground)}');">
    <div class="ambient" aria-hidden="true">
      <span class="ambient-orb ambient-orb--a"></span>
      <span class="ambient-orb ambient-orb--b"></span>
      <span class="ambient-line"></span>
    </div>

    <header class="topbar">
      <a class="brand" href="${escapeHtml(homePath)}">
        <span>${escapeHtml(siteBrand.name)}</span>
        <small>${escapeHtml(siteBrand.tagline)}</small>
      </a>
      <div class="utility-controls">
        ${languageSwitchMarkup}
        <button class="menu-button" type="button" aria-expanded="false" aria-controls="side-menu" aria-label="Abrir menu de navegacion">
          <span class="menu-icon" aria-hidden="true"></span>
          <span class="menu-text">Menu</span>
        </button>
      </div>
    </header>

    <aside class="side-menu" id="side-menu" aria-hidden="true">
      <div class="side-menu__inner">
        <p class="side-menu__title">Navegacion</p>
        ${navMarkup}
      </div>
    </aside>

    <button class="menu-backdrop" type="button" aria-label="Cerrar menu"></button>

    <main class="page-wrap">
      ${breadcrumbs}
      ${heroMarkup}
      ${tickerMarkup}
      ${homeShowcaseMarkup}
      ${salesInventoryMarkup}

      <section class="content-block">
        <h2>Puntos clave de esta vista</h2>
        <div class="feature-grid">${cardsMarkup}</div>
      </section>

      ${galleryMarkup}
      ${relatedMarkup}
      ${formMarkup}
      ${faqMarkup}
    </main>

    <script type="module" src="/src/scripts/menu.js"></script>
  </body>
</html>
`;
}

function routeToHtmlDestination(routePath) {
  if (routePath === '/') {
    return path.join(projectRoot, 'index.html');
  }

  const destinationDirectory = path.join(projectRoot, routePath.slice(1));
  return path.join(destinationDirectory, 'index.html');
}

function validateData() {
  const flatRoutes = flattenBaseRoutes(routeTree);

  const seenIds = new Set();
  for (const route of flatRoutes) {
    if (!route.id) {
      throw new Error('Cada ruta debe tener un id unico.');
    }

    if (seenIds.has(route.id)) {
      throw new Error(`Route id duplicado: ${route.id}`);
    }

    seenIds.add(route.id);
  }

  const routeIdByDefaultPath = new Map(flatRoutes.map((route) => [route.paths[defaultLocale], route.id]));
  const defaultPathById = new Map(flatRoutes.map((route) => [route.id, route.paths[defaultLocale]]));

  for (const route of flatRoutes) {
    const sourcePath = route.paths[defaultLocale];
    if (!pages[sourcePath]) {
      throw new Error(`Falta contenido en pages para la ruta base ${sourcePath}`);
    }
  }

  const pagePaths = new Set(Object.keys(pages).map((entry) => normalizePath(entry)));
  for (const pagePath of pagePaths) {
    if (!routeIdByDefaultPath.has(pagePath)) {
      throw new Error(`Existe contenido sin ruta base asociada en routeTree: ${pagePath}`);
    }
  }

  for (const localeCode of localeCodes) {
    const seenPaths = new Set();

    for (const route of flatRoutes) {
      const localizedPath = route.paths[localeCode];
      if (seenPaths.has(localizedPath)) {
        throw new Error(`Ruta duplicada para locale ${localeCode}: ${localizedPath}`);
      }

      seenPaths.add(localizedPath);
    }
  }

  const pathByLocaleAndRouteId = new Map(
    localeCodes.map((localeCode) => [
      localeCode,
      new Map(flatRoutes.map((route) => [route.id, route.paths[localeCode]]))
    ])
  );

  return {
    flatRoutes,
    routeIdByDefaultPath,
    defaultPathById,
    pathByLocaleAndRouteId
  };
}

function ensurePages() {
  const { flatRoutes, routeIdByDefaultPath, defaultPathById, pathByLocaleAndRouteId } = validateData();
  let generatedCount = 0;

  for (const localeCode of localeCodes) {
    const localizedTree = localizeTree(routeTree, localeCode);
    const localizedFlatRoutes = flattenLocalizedRoutes(localizedTree);
    const routePathById = new Map(localizedFlatRoutes.map((route) => [route.id, route.path]));
    const routeLabelById = new Map(localizedFlatRoutes.map((route) => [route.id, route.label]));

    for (const route of flatRoutes) {
      const currentPath = route.paths[localeCode];

      const html = renderPage({
        locale: localeCode,
        currentRouteId: route.id,
        currentPath,
        localizedTree,
        routePathById,
        routeLabelById,
        defaultPathById,
        routeIdByDefaultPath,
        pathByLocaleAndRouteId
      });

      const destination = routeToHtmlDestination(currentPath);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.writeFileSync(destination, html, 'utf8');
      generatedCount += 1;
    }
  }

  return generatedCount;
}

const generatedCount = ensurePages();

console.log(`[sync-pages] Paginas generadas: ${generatedCount}`);
