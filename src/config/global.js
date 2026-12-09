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
      termino: 'Adaptación',
      significado:
        'proceso mediante el cual los conejos se ajustan progresivamente a las condiciones ambientales, alimentarias, sanitarias, de alojamiento y manejo de la nueva unidad productiva.',
    },
    {
      termino: 'Adaptación comportamental',
      significado:
        'proceso mediante el cual el animal modifica su respuesta frente al nuevo ambiente, las instalaciones, el manejo y la presencia de personas, y alcanza estabilidad conductual.',
    },
    {
      termino: 'Condición corporal',
      significado:
        'valoración del estado físico del animal a partir de sus reservas corporales, utilizada para apoyar la evaluación de su estado nutricional y su condición general.',
    },
    {
      termino: 'Cuarentena',
      significado:
        'medida sanitaria en la que los animales de nuevo ingreso permanecen separados y bajo seguimiento para identificar riesgos o alteraciones antes de incorporarlos al sistema productivo.',
    },
    {
      termino: 'Desembarque',
      significado:
        'procedimiento para retirar a los animales del medio de transporte y conducirlos al área de recepción, reduciendo golpes, caídas, miedo y manipulación innecesaria.',
    },
    {
      termino: 'Identificación animal',
      significado:
        'sistema utilizado para reconocer individualmente o por lote a los conejos y relacionarlos con sus registros sanitarios, reproductivos y productivos.',
    },
    {
      termino: 'Matriz de ubicación',
      significado:
        'registro que relaciona el código individual de cada animal con el área, el módulo, el alojamiento y la fecha de cada movimiento.',
    },
    {
      termino: 'Novedad sanitaria',
      significado:
        'alteración identificada en el estado de salud del animal que requiere registro, seguimiento, valoración o intervención según su importancia.',
    },
    {
      termino: 'Pie de cría',
      significado:
        'conjunto de conejos seleccionados por sus características sanitarias, reproductivas, productivas y genéticas para conformar o fortalecer el grupo reproductor.',
    },
    {
      termino: 'Procedencia',
      significado:
        'información sobre el origen del animal, como el predio, criadero o proveedor, necesaria para establecer su trazabilidad.',
    },
    {
      termino: 'Recepción',
      significado:
        'conjunto de procedimientos realizados al ingreso de los animales para verificar su identidad, procedencia, estado general, documentación y condiciones de llegada.',
    },
    {
      termino: 'Selección',
      significado:
        'proceso para identificar y elegir animales con características deseables para la reproducción, considerando su sanidad, condición corporal, características reproductivas, origen y potencial productivo.',
    },
    {
      termino: 'Transporte animal',
      significado:
        'movilización de los conejos desde su lugar de origen hasta la unidad productiva, con medidas que reducen riesgos, lesiones, estrés y afectaciones al bienestar.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'capacidad de identificar y seguir a un animal o lote durante las diferentes etapas de permanencia y manejo dentro de la unidad productiva.',
    },
  ],
  referencias: [
    {
      referencia:
        'Congreso de Colombia. (1989). Ley 84 de 1989, por la cual se adopta el Estatuto Nacional de Protección de los Animales y se crean unas contravenciones y se regula lo referente a su procedimiento y competencia. Diario Oficial.',
      link: '',
    },
    {
      referencia:
        'Congreso de Colombia. (2016). Ley 1774 de 2016, por medio de la cual se modifican el Código Civil, la Ley 84 de 1989, el Código Penal, el Código de Procedimiento Penal y se dictan otras disposiciones. Diario Oficial.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (s. f.). Metodología para evaluar bienestar animal en conejos (versión 2.0).',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2021). Resolución 90464 de 2021, por medio de la cual se establece el Registro Sanitario de Predio Pecuario (RSPP) y se dictan otras disposiciones.',
      link: '',
    },
    {
      referencia:
        'Instituto Colombiano Agropecuario. (2023). Resolución 12486 de 2023, por la cual se establecen los requisitos y el procedimiento para obtener el Registro Sanitario de Predio Pecuario de las especies cuyícola y cunícola.',
      link: '',
    },
    {
      referencia:
        'Lebas, F., Coudert, P., Rouvier, R. y de Rochambeau, H. (1986). The rabbit: Husbandry, health and production. Organización de las Naciones Unidas para la Alimentación y la Agricultura.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Agricultura y Desarrollo Rural. (2022). Resolución 000205 de 2022, por la cual se adopta el Manual de condiciones de bienestar animal en la producción de conejos y/o cuyes en el sector agropecuario.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Transporte e Instituto Colombiano Agropecuario. (2022). Resolución 20223040006915 de 2022, por la cual se adopta el manual de procedimientos para el transporte, manejo y movilización de animales en pie.',
      link: '',
    },
    {
      referencia:
        'Ministerio de Transporte e Instituto Colombiano Agropecuario. (2026). Resolución 20263040030395 de 2026, por la cual se actualiza el manual de procedimientos para la movilización y manejo de animales en pie.',
      link: '',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06 - Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Paola Andrea Tello Zambrano',
          cargo: 'Experta temática',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paula Marcela Vidal Quintero',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Juan José Calderón Gutiérrez',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristian Fernando Martinez Sánchez',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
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
