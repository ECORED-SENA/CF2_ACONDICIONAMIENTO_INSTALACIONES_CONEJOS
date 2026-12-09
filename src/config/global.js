export default {
  global: {
    Name: 'Gestión, adecuación y manejo integral de la unidad productiva cunícola',
    Description:
      'Este componente formativo orienta la selección, recepción, transporte, cuarentena, adaptación e instalación del pie de cría cunícola. Integra criterios de bienestar animal, bioseguridad, sanidad y funcionamiento de las instalaciones. Desarrolla procedimientos de identificación, registros y trazabilidad, junto con indicadores para evaluar resultados, analizar deficiencias y aplicar acciones de mejoramiento que favorezcan una incorporación segura, organizada y eficiente de los reproductores.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Caracterización y selección del pie de cría',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Características del pie de cría según especie, raza, edad y sexo',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Criterios para la selección del pie de cría',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Identificación individual y trazabilidad de los animales',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo:
              'Registros de procedencia y antecedentes productivos y sanitarios',
            hash: 't_1_4',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Recepción y transporte del pie de cría',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo:
              'Procedimientos y protocolos para la recepción de especies menores',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Transporte, desembarque y manejo de los animales',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo:
              'Verificación del número, identificación, raza, sexo y edad',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo:
              'Evaluación inicial de la condición general de los animales',
            hash: 't_2_4',
          },
          {
            numero: '2.5',
            titulo: 'Registros de recepción y procedencia',
            hash: 't_2_5',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Cuarentena y adaptación del nuevo pie de cría',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Protocolos de cuarentena y aislamiento sanitario',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Procedimientos de adaptación al nuevo sistema productivo',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo:
              'Identificación de alteraciones sanitarias durante la recepción y adaptación',
            hash: 't_3_3',
          },
          {
            numero: '3.4',
            titulo:
              'Identificación de alteraciones comportamentales y respuesta de adaptación',
            hash: 't_3_4',
          },
          {
            numero: '3.5',
            titulo: 'Seguimiento del proceso de adaptación',
            hash: 't_3_5',
          },
          {
            numero: '3.6',
            titulo: 'Criterio de decisión final',
            hash: 't_3_6',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Instalación y ubicación del nuevo pie de cría',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo:
              'Preparación y verificación de las condiciones de las instalaciones para la recepción',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Procedimientos para la instalación del nuevo pie de cría',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo:
              'Ubicación de los animales según la distribución establecida',
            hash: 't_4_3',
          },
          {
            numero: '4.4',
            titulo:
              'Verificación de las condiciones de funcionamiento requeridas para la instalación',
            hash: 't_4_4',
          },
          {
            numero: '4.5',
            titulo: 'Registros de instalación y ubicación de los animales',
            hash: 't_4_5',
          },
          {
            numero: '4.6',
            titulo:
              'Integración de instalación, bienestar y Buenas Prácticas Cunícolas',
            hash: 't_4_6',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Término',
      significado: 'Definición',
    },
  ],
  referencias: [
    {
      referencia: '',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo: 'Líder del Ecosistema',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Olga Constanza Bermúdez',
          cargo: 'Responsable de línea de producción Huila',
          centro: 'Dirección General',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: '',
          cargo: '',
          centro: 'Centro XYZ - Regional XYZ',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: '',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: '',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: '',
          cargo: '',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: '',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: '',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
