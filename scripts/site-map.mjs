export const siteBrand = {
  name: 'Bizi Usurbil',
  tagline: 'Venta y reparacion de bicicletas en Usurbil'
};

export const defaultLocale = 'es';

export const locales = [
  { code: 'es', label: 'ES' },
  { code: 'eu', label: 'EU' }
];

export const routeTree = [
  {
    id: 'home',
    paths: {
      es: '/',
      eu: '/eu/'
    },
    label: {
      es: 'Inicio',
      eu: 'Hasiera'
    }
  },
  {
    id: 'about',
    paths: {
      es: '/quienes-somos/',
      eu: '/eu/nor-gara/'
    },
    label: {
      es: 'Quienes somos',
      eu: 'Nor gara'
    }
  },
  {
    id: 'contact',
    paths: {
      es: '/contacta-con-nosotros/',
      eu: '/eu/jarri-gurekin-harremanetan/'
    },
    label: {
      es: 'Contacta con nosotros',
      eu: 'Jarri gurekin harremanetan'
    }
  },
  {
    id: 'services',
    paths: {
      es: '/servicios/',
      eu: '/eu/zerbitzuak/'
    },
    label: {
      es: 'Servicios',
      eu: 'Zerbitzuak'
    },
    children: [
      {
        id: 'sales',
        paths: {
          es: '/servicios/venta-bicicletas/',
          eu: '/eu/zerbitzuak/bizikleten-salmenta/'
        },
        label: {
          es: 'Venta bicicletas',
          eu: 'Bizikleten salmenta'
        },
        children: [
          {
            id: 'road-bikes',
            paths: {
              es: '/servicios/venta-bicicletas/bicicletas-carretera/',
              eu: '/eu/zerbitzuak/bizikleten-salmenta/errepideko-bizikletak/'
            },
            label: {
              es: 'Bicicletas carretera',
              eu: 'Errepideko bizikletak'
            }
          },
          {
            id: 'mountain-bikes',
            paths: {
              es: '/servicios/venta-bicicletas/bicicletas-montana/',
              eu: '/eu/zerbitzuak/bizikleten-salmenta/mendiko-bizikletak/'
            },
            label: {
              es: 'Bicicletas montana',
              eu: 'Mendiko bizikletak'
            }
          },
          {
            id: 'kids-bikes',
            paths: {
              es: '/servicios/venta-bicicletas/bicicletas-infantiles/',
              eu: '/eu/zerbitzuak/bizikleten-salmenta/haurren-bizikletak/'
            },
            label: {
              es: 'Bicicletas infantiles',
              eu: 'Haurren bizikletak'
            }
          },
          {
            id: 'used-bikes',
            paths: {
              es: '/servicios/venta-bicicletas/bicicletas-segunda-mano/',
              eu: '/eu/zerbitzuak/bizikleten-salmenta/bigarren-eskuko-bizikletak/'
            },
            label: {
              es: 'Bicicletas segunda mano',
              eu: 'Bigarren eskuko bizikletak'
            }
          }
        ]
      },
      {
        id: 'repair',
        paths: {
          es: '/servicios/reparacion-bicicletas/',
          eu: '/eu/zerbitzuak/bizikleten-konponketa/'
        },
        label: {
          es: 'Reparacion bicicletas',
          eu: 'Bizikleten konponketa'
        },
        children: [
          {
            id: 'integral-repair',
            paths: {
              es: '/servicios/reparacion-bicicletas/reparacion-integral/',
              eu: '/eu/zerbitzuak/bizikleten-konponketa/konponketa-integrala/'
            },
            label: {
              es: 'Reparacion integral',
              eu: 'Konponketa integrala'
            }
          },
          {
            id: 'tune-up',
            paths: {
              es: '/servicios/reparacion-bicicletas/puesta-a-punto/',
              eu: '/eu/zerbitzuak/bizikleten-konponketa/doiketa-osoa/'
            },
            label: {
              es: 'Puesta a punto',
              eu: 'Doiketa osoa'
            }
          }
        ]
      }
    ]
  },
  {
    id: 'faq',
    paths: {
      es: '/preguntas-frecuentes/',
      eu: '/eu/ohiko-galderak/'
    },
    label: {
      es: 'Preguntas frecuentes',
      eu: 'Ohiko galderak'
    }
  }
];

export const pages = {
  '/': {
    metaTitle: 'Inicio | Bizi Usurbil',
    description: 'Tienda y taller de bicicletas en Usurbil con catalogo de venta y servicios de reparacion.',
    eyebrow: 'Coleccion 2026',
    h1: 'Bicicletas listas para dominar cada terreno',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet dictum urna. Integer suscipit, odio nec efficitur varius, metus nisi luctus libero.',
    bodyClass: 'home-bh',
    heroVideo: '/videos/5790075-hd_1920_1080_30fps.mp4',
    heroImage: 'inicio.svg',
    heroAlt: 'Escaparate con bicicletas preparadas para salir',
    heroStats: [
      { value: '+230', label: 'Bicis ajustadas al mes' },
      { value: '48h', label: 'Media en puesta a punto' },
      { value: '98%', label: 'Clientes recurrentes' }
    ],
    heroTicker: ['ROAD', 'GRAVEL', 'MTB', 'KIDS', 'SECOND HAND', 'TALLER PRO'],
    homeShowcase: [
      {
        tag: 'NUEVO',
        title: 'Bicicletas de carretera',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis ultricies sem eu tristique semper.',
        image: 'bicicletas-carretera.svg',
        href: '/servicios/venta-bicicletas/bicicletas-carretera/'
      },
      {
        tag: 'TALLER',
        title: 'Reparacion integral',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean placerat augue id arcu porttitor tempor.',
        image: 'reparacion-integral.svg',
        href: '/servicios/reparacion-bicicletas/reparacion-integral/'
      },
      {
        tag: 'SELECCION',
        title: 'Segunda mano revisada',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras non ex elementum, pretium erat in, faucibus dolor.',
        image: 'bicicletas-segunda-mano.svg',
        href: '/servicios/venta-bicicletas/bicicletas-segunda-mano/'
      }
    ],
    cards: [
      {
        title: 'Catalogo en movimiento',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer mattis justo ac urna feugiat, a faucibus ipsum dignissim.'
      },
      {
        title: 'Taller de proximidad',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque iaculis urna vel turpis pretium, in molestie dui pharetra.'
      },
      {
        title: 'Asesoria de uso real',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse potenti. Pellentesque habitant morbi tristique senectus.'
      }
    ],
    gallery: [
      {
        image: 'venta-bicicletas.svg',
        alt: 'Zona de venta de bicicletas',
        caption: 'Muestra comercial con modelos para ciudad, monte y carretera.'
      },
      {
        image: 'reparacion-integral.svg',
        alt: 'Mesa de trabajo del taller',
        caption: 'Revision tecnica con checklist completo en cada entrada de taller.'
      }
    ],
    ctaPrimary: {
      label: 'Ver servicios',
      href: '/servicios/'
    },
    ctaSecondary: {
      label: 'Contactar ahora',
      href: '/contacta-con-nosotros/'
    },
    relatedPaths: ['/quienes-somos/', '/preguntas-frecuentes/']
  },
  '/quienes-somos/': {
    metaTitle: 'Quienes somos | Bizi Usurbil',
    description: 'Conoce al equipo de Bizi Usurbil y nuestra forma de trabajar en venta y reparacion de bicicletas.',
    eyebrow: 'Equipo de Usurbil',
    h1: 'Pasamos del pedal a la solucion',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean id dui a massa euismod vestibulum. Donec interdum bibendum velit.',
    heroImage: 'quienes-somos.svg',
    heroAlt: 'Equipo tecnico de la tienda con bicicletas',
    cards: [
      {
        title: 'Especialistas en ciclo urbano',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris at nibh in mi gravida volutpat quis nec ipsum.'
      },
      {
        title: 'Criterio tecnico claro',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed malesuada odio ut viverra interdum. Aliquam erat volutpat.'
      },
      {
        title: 'Atencion sin prisa',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean vulputate sem ac lectus pellentesque sagittis.'
      }
    ],
    gallery: [
      {
        image: 'servicios.svg',
        alt: 'Mostrador del taller',
        caption: 'Espacio organizado para diagnostico, reparacion y entrega.'
      },
      {
        image: 'bicicletas-montana.svg',
        alt: 'Bicicletas listas para ruta de monte',
        caption: 'Preparaciones especificas para terrenos tecnicos y rutas largas.'
      }
    ],
    ctaPrimary: {
      label: 'Conocer servicios',
      href: '/servicios/'
    },
    ctaSecondary: {
      label: 'Hablar con el equipo',
      href: '/contacta-con-nosotros/'
    },
    relatedPaths: ['/servicios/', '/contacta-con-nosotros/']
  },
  '/contacta-con-nosotros/': {
    metaTitle: 'Contacta con nosotros | Bizi Usurbil',
    description: 'Formulario y datos de contacto para venta y reparacion de bicicletas en Usurbil.',
    eyebrow: 'Te respondemos rapido',
    h1: 'Contacta con el taller y la tienda',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam egestas sapien sed ligula varius, et hendrerit est vestibulum.',
    heroImage: 'contacto.svg',
    heroAlt: 'Mostrador de atencion con herramientas y catalogos',
    cards: [
      {
        title: 'Asesoramiento previo',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc laoreet justo vel mauris feugiat, et tristique risus dictum.'
      },
      {
        title: 'Presupuesto orientativo',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ut tortor eu dui tempus gravida vel vitae dolor.'
      },
      {
        title: 'Agenda flexible',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec rhoncus turpis sed neque vehicula, eget faucibus leo posuere.'
      }
    ],
    gallery: [
      {
        image: 'quienes-somos.svg',
        alt: 'Persona atendiendo consulta sobre bicicletas',
        caption: 'Atencion cercana para dudas tecnicas y comerciales.'
      },
      {
        image: 'puesta-a-punto.svg',
        alt: 'Revision rapida en banco de trabajo',
        caption: 'Servicio express para ajustes basicos y seguridad de uso.'
      }
    ],
    ctaPrimary: {
      label: 'Explorar servicios',
      href: '/servicios/'
    },
    ctaSecondary: {
      label: 'Ver preguntas frecuentes',
      href: '/preguntas-frecuentes/'
    },
    relatedPaths: ['/servicios/', '/preguntas-frecuentes/'],
    showForm: true
  },
  '/servicios/': {
    metaTitle: 'Servicios | Bizi Usurbil',
    description: 'Servicios de venta y reparacion de bicicletas disponibles en Bizi Usurbil.',
    eyebrow: 'Oferta central',
    h1: 'Servicios de venta y reparacion',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus volutpat eros non justo laoreet, in semper nunc faucibus.',
    heroImage: 'servicios.svg',
    heroAlt: 'Mapa de servicios de tienda y taller',
    cards: [
      {
        title: 'Venta guiada por uso',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent condimentum lectus at lacus eleifend, ac mattis purus egestas.'
      },
      {
        title: 'Reparacion con checklist',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi cursus nisl in leo tempus, vitae feugiat velit feugiat.'
      },
      {
        title: 'Seguimiento post entrega',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla eu sem ac justo porttitor bibendum at a mauris.'
      }
    ],
    gallery: [
      {
        image: 'venta-bicicletas.svg',
        alt: 'Zona de entrega de bicicletas nuevas',
        caption: 'Stock renovado segun temporada y tipo de ruta.'
      },
      {
        image: 'reparacion-bicicletas.svg',
        alt: 'Zona de reparaciones en curso',
        caption: 'Flujo de trabajo por prioridad y estado de cada bicicleta.'
      }
    ],
    ctaPrimary: {
      label: 'Ir a venta bicicletas',
      href: '/servicios/venta-bicicletas/'
    },
    ctaSecondary: {
      label: 'Ir a reparacion bicicletas',
      href: '/servicios/reparacion-bicicletas/'
    }
  },
  '/servicios/venta-bicicletas/': {
    metaTitle: 'Venta bicicletas | Bizi Usurbil',
    description: 'Venta de bicicletas de carretera, montana, infantiles y segunda mano.',
    eyebrow: 'Area comercial',
    h1: 'Venta de bicicletas para cada perfil',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed auctor purus at velit aliquet, vitae accumsan sapien laoreet.',
    heroImage: 'venta-bicicletas.svg',
    heroAlt: 'Exposicion de distintos modelos de bicicletas',
    cards: [
      {
        title: 'Analisis de necesidades',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam porttitor eros at nisi bibendum, quis eleifend lorem auctor.'
      },
      {
        title: 'Configuracion personalizada',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae velit vel risus lacinia tincidunt et nec sapien.'
      },
      {
        title: 'Garantia y mantenimiento',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque eu risus sed diam tincidunt feugiat at in elit.'
      }
    ],
    gallery: [
      {
        image: 'bicicletas-carretera.svg',
        alt: 'Bicicleta de carretera',
        caption: 'Modelos ligeros y aerodinamicos para tiradas largas.'
      },
      {
        image: 'bicicletas-segunda-mano.svg',
        alt: 'Bicicletas reacondicionadas',
        caption: 'Segunda mano revisada en taller con entrega certificada.'
      }
    ],
    ctaPrimary: {
      label: 'Contactar para compra',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Volver a servicios',
      href: '/servicios/'
    }
  },
  '/servicios/venta-bicicletas/bicicletas-carretera/': {
    metaTitle: 'Bicicletas carretera | Bizi Usurbil',
    description: 'Modelos de carretera para entrenamiento, gran fondo y rendimiento.',
    eyebrow: 'Catalogo carretera',
    h1: 'Bicicletas de carretera',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus vitae sem a arcu dictum iaculis id sed justo.',
    heroImage: 'bicicletas-carretera.svg',
    heroAlt: 'Bicicleta de carretera en fondo dinamico',
    cards: [
      {
        title: 'Geometria y talla',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis posuere arcu sit amet lacus feugiat, non vulputate risus bibendum.'
      },
      {
        title: 'Rendimiento por presupuesto',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut porttitor sem vitae dui feugiat, vel facilisis libero luctus.'
      },
      {
        title: 'Entrega optimizada',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed suscipit felis nec turpis rhoncus, id volutpat urna luctus.'
      }
    ],
    gallery: [
      {
        image: 'venta-bicicletas.svg',
        alt: 'Vitrina de bicicletas de carretera',
        caption: 'Comparativa visual de cuadros, grupos y ruedas.'
      },
      {
        image: 'reparacion-integral.svg',
        alt: 'Revision final de bicicleta de carretera',
        caption: 'Ajustes de precision antes de la entrega final.'
      }
    ],
    ctaPrimary: {
      label: 'Solicitar asesoramiento',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Ver toda la venta',
      href: '/servicios/venta-bicicletas/'
    },
    relatedPaths: [
      '/servicios/venta-bicicletas/bicicletas-montana/',
      '/servicios/venta-bicicletas/bicicletas-infantiles/'
    ]
  },
  '/servicios/venta-bicicletas/bicicletas-montana/': {
    metaTitle: 'Bicicletas montana | Bizi Usurbil',
    description: 'Bicicletas de montana para iniciacion, trail y uso tecnico.',
    eyebrow: 'Catalogo montana',
    h1: 'Bicicletas de montana',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum interdum arcu at aliquet fermentum. Integer sollicitudin orci vel risus.',
    heroImage: 'bicicletas-montana.svg',
    heroAlt: 'Bicicleta de montana preparada para sendero',
    cards: [
      {
        title: 'Suspension y recorridos',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas ac nisl semper, mattis eros at, dictum lorem.'
      },
      {
        title: 'Neumatico segun terreno',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce dictum nibh ut ipsum auctor, non bibendum turpis pharetra.'
      },
      {
        title: 'Montaje por etapas',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc volutpat tortor sit amet malesuada euismod.'
      }
    ],
    gallery: [
      {
        image: 'servicios.svg',
        alt: 'Panel de componentes de montana',
        caption: 'Versiones para trail suave y para sendero tecnico.'
      },
      {
        image: 'puesta-a-punto.svg',
        alt: 'Ajuste de transmision para montana',
        caption: 'Calibracion de cambios y frenos para uso exigente.'
      }
    ],
    ctaPrimary: {
      label: 'Reservar consulta',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Volver a venta bicicletas',
      href: '/servicios/venta-bicicletas/'
    },
    relatedPaths: [
      '/servicios/venta-bicicletas/bicicletas-carretera/',
      '/servicios/venta-bicicletas/bicicletas-segunda-mano/'
    ]
  },
  '/servicios/venta-bicicletas/bicicletas-infantiles/': {
    metaTitle: 'Bicicletas infantiles | Bizi Usurbil',
    description: 'Modelos infantiles por talla y etapa de aprendizaje.',
    eyebrow: 'Catalogo infantil',
    h1: 'Bicicletas infantiles seguras',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse ut tortor at risus vestibulum cursus et at turpis.',
    heroImage: 'bicicletas-infantiles.svg',
    heroAlt: 'Bicicletas infantiles de varios tamanos',
    cards: [
      {
        title: 'Tallas por crecimiento',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a quam hendrerit, commodo tortor in, imperdiet odio.'
      },
      {
        title: 'Seguridad en primer plano',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ac lectus quis sem feugiat semper at ut augue.'
      },
      {
        title: 'Acompanamiento familiar',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam id lacus eu sem volutpat rhoncus in sit amet nisl.'
      }
    ],
    gallery: [
      {
        image: 'bicicletas-segunda-mano.svg',
        alt: 'Zona de bicicletas infantiles reacondicionadas',
        caption: 'Alternativas para aprender con presupuesto controlado.'
      },
      {
        image: 'contacto.svg',
        alt: 'Atencion personalizada para familias',
        caption: 'Recomendaciones por altura, uso y experiencia previa.'
      }
    ],
    ctaPrimary: {
      label: 'Pedir recomendacion',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Ver preguntas frecuentes',
      href: '/preguntas-frecuentes/'
    },
    relatedPaths: [
      '/servicios/venta-bicicletas/bicicletas-carretera/',
      '/servicios/venta-bicicletas/bicicletas-montana/'
    ]
  },
  '/servicios/venta-bicicletas/bicicletas-segunda-mano/': {
    metaTitle: 'Bicicletas segunda mano | Bizi Usurbil',
    description: 'Selecciones de segunda mano revisadas y con entrega documentada.',
    eyebrow: 'Catalogo segunda mano',
    h1: 'Bicicletas de segunda mano revisadas',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque pulvinar urna sit amet volutpat vulputate. Curabitur rutrum dapibus.',
    heroImage: 'bicicletas-segunda-mano.svg',
    heroAlt: 'Exposicion de bicicletas de segunda mano',
    cards: [
      {
        title: 'Reacondicionamiento certificado',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed tincidunt lorem id magna viverra, vel interdum sem luctus.'
      },
      {
        title: 'Historial visible',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque bibendum nulla in justo dapibus, ut bibendum eros ornare.'
      },
      {
        title: 'Relacion calidad precio',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin scelerisque purus quis est dignissim congue.'
      }
    ],
    gallery: [
      {
        image: 'reparacion-bicicletas.svg',
        alt: 'Bicicletas en proceso de revision',
        caption: 'Cada unidad pasa por control de frenos, ruedas y transmision.'
      },
      {
        image: 'inicio.svg',
        alt: 'Exposicion principal de tienda',
        caption: 'Stock mixto con rotacion semanal y nuevas entradas.'
      }
    ],
    ctaPrimary: {
      label: 'Consultar disponibilidad',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Volver a venta bicicletas',
      href: '/servicios/venta-bicicletas/'
    },
    relatedPaths: [
      '/servicios/venta-bicicletas/bicicletas-infantiles/',
      '/servicios/venta-bicicletas/bicicletas-montana/'
    ]
  },
  '/servicios/reparacion-bicicletas/': {
    metaTitle: 'Reparacion bicicletas | Bizi Usurbil',
    description: 'Servicios de mantenimiento, reparacion integral y puesta a punto de bicicletas.',
    eyebrow: 'Area tecnica',
    h1: 'Reparacion de bicicletas con metodo',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent interdum lacus sed velit sollicitudin, ac vulputate tortor lacinia.',
    heroImage: 'reparacion-bicicletas.svg',
    heroAlt: 'Banco de reparacion con herramientas especializadas',
    cards: [
      {
        title: 'Diagnostico claro',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis nec lorem faucibus, pellentesque est sed, posuere risus.'
      },
      {
        title: 'Plan de intervencion',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer blandit orci sed feugiat viverra.'
      },
      {
        title: 'Entrega documentada',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras ultrices libero ut magna viverra, ut tempus turpis tristique.'
      }
    ],
    gallery: [
      {
        image: 'reparacion-integral.svg',
        alt: 'Despiece de bicicleta en revision integral',
        caption: 'Intervencion completa sobre seguridad, rendimiento y desgaste.'
      },
      {
        image: 'puesta-a-punto.svg',
        alt: 'Ajustes finos de puesta a punto',
        caption: 'Ajustes rapidos para mantener la bicicleta lista cada semana.'
      }
    ],
    ctaPrimary: {
      label: 'Pedir cita de taller',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Volver a servicios',
      href: '/servicios/'
    }
  },
  '/servicios/reparacion-bicicletas/reparacion-integral/': {
    metaTitle: 'Reparacion integral | Bizi Usurbil',
    description: 'Servicio de reparacion integral para recuperar rendimiento y seguridad.',
    eyebrow: 'Servicio premium',
    h1: 'Reparacion integral de bicicletas',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur feugiat est non nulla varius, non sodales justo accumsan.',
    heroImage: 'reparacion-integral.svg',
    heroAlt: 'Reparacion integral con componentes desmontados',
    cards: [
      {
        title: 'Inspeccion por subsistemas',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In pellentesque mi at nisl pulvinar, ac posuere massa viverra.'
      },
      {
        title: 'Sustitucion preventiva',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum vel nunc vitae dui convallis aliquam.'
      },
      {
        title: 'Test final de entrega',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam feugiat tortor quis ante aliquet tempor.'
      }
    ],
    gallery: [
      {
        image: 'reparacion-bicicletas.svg',
        alt: 'Area de desmontaje',
        caption: 'Registro de piezas y tiempos para trazabilidad completa.'
      },
      {
        image: 'bicicletas-carretera.svg',
        alt: 'Bicicleta lista tras reparacion integral',
        caption: 'Entrega optimizada y preparada para ruta real.'
      }
    ],
    ctaPrimary: {
      label: 'Solicitar reparacion integral',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Ver reparacion bicicletas',
      href: '/servicios/reparacion-bicicletas/'
    },
    relatedPaths: ['/servicios/reparacion-bicicletas/puesta-a-punto/']
  },
  '/servicios/reparacion-bicicletas/puesta-a-punto/': {
    metaTitle: 'Puesta a punto | Bizi Usurbil',
    description: 'Servicio de puesta a punto para revisiones periodicas y ajustes rapidos.',
    eyebrow: 'Servicio recurrente',
    h1: 'Puesta a punto rapida y precisa',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nam sed nibh et mauris vehicula blandit vitae vitae lorem.',
    heroImage: 'puesta-a-punto.svg',
    heroAlt: 'Mecanico ajustando frenos y transmision',
    cards: [
      {
        title: 'Chequeo de seguridad',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam ornare sem sed sem vestibulum, ac posuere nisl luctus.'
      },
      {
        title: 'Ajustes de precision',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec non eros nec neque eleifend vulputate quis a massa.'
      },
      {
        title: 'Entrega en tiempo corto',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce ac magna et sem tincidunt consequat.'
      }
    ],
    gallery: [
      {
        image: 'contacto.svg',
        alt: 'Recepcion de bicicletas para puesta a punto',
        caption: 'Entrada agil con checklist y confirmacion de alcance.'
      },
      {
        image: 'servicios.svg',
        alt: 'Resumen de tareas de puesta a punto',
        caption: 'Mantenimiento recurrente pensado para uso diario.'
      }
    ],
    ctaPrimary: {
      label: 'Reservar puesta a punto',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Ver reparacion bicicletas',
      href: '/servicios/reparacion-bicicletas/'
    },
    relatedPaths: ['/servicios/reparacion-bicicletas/reparacion-integral/']
  },
  '/preguntas-frecuentes/': {
    metaTitle: 'Preguntas frecuentes | Bizi Usurbil',
    description: 'Respuestas frecuentes sobre compra, mantenimiento y tiempos de reparacion.',
    eyebrow: 'Ayuda rapida',
    h1: 'Preguntas frecuentes',
    lead: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed at lorem sit amet lorem ultricies luctus ut vitae massa.',
    heroImage: 'preguntas-frecuentes.svg',
    heroAlt: 'Tarjetas con preguntas sobre bicicletas y taller',
    cards: [
      {
        title: 'Compra informada',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. In ac sapien consequat, aliquet eros non, dictum sem.'
      },
      {
        title: 'Mantenimiento claro',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec sed arcu eu sapien egestas posuere at non massa.'
      },
      {
        title: 'Servicios sin sorpresas',
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vehicula lectus nec velit ultricies faucibus.'
      }
    ],
    gallery: [
      {
        image: 'inicio.svg',
        alt: 'Panel informativo en tienda',
        caption: 'Informacion visible para dudas de compra y mantenimiento.'
      },
      {
        image: 'contacto.svg',
        alt: 'Atencion a preguntas de clientes',
        caption: 'Canales directos para resolver dudas antes de contratar.'
      }
    ],
    ctaPrimary: {
      label: 'Contactar con el equipo',
      href: '/contacta-con-nosotros/'
    },
    ctaSecondary: {
      label: 'Explorar servicios',
      href: '/servicios/'
    },
    relatedPaths: ['/servicios/', '/contacta-con-nosotros/'],
    faqs: [
      {
        question: 'Lorem ipsum dolor sit amet, cuanto tarda una puesta a punto?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vitae est a lectus hendrerit bibendum vitae at magna.'
      },
      {
        question: 'Lorem ipsum dolor sit amet, trabajais con cita previa?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean molestie arcu vitae sem commodo, non molestie risus eleifend.'
      },
      {
        question: 'Lorem ipsum dolor sit amet, incluye garantia la segunda mano?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi aliquam purus at lectus venenatis, sed efficitur arcu varius.'
      },
      {
        question: 'Lorem ipsum dolor sit amet, se puede financiar una bicicleta?',
        answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer eleifend augue ac erat sollicitudin, non elementum lorem cursus.'
      }
    ]
  }
};
