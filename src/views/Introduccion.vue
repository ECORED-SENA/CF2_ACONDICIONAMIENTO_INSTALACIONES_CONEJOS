<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      p La gestión de una unidad productiva cunícola exige seleccionar reproductores compatibles con los objetivos de la explotación y preparar las condiciones necesarias para recibirlos. Este componente desarrolla la selección, el transporte, la recepción, la cuarentena, la adaptación y la instalación del pie de cría. También relaciona estas actividades con la bioseguridad, la sanidad, el bienestar animal y la seguridad del personal.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl.mb-4.mb-lg-0
          .caja-1(data-aos="zoom-in").mb-3
            .row.align-items-center
              .col-xl-auto
                figure
                  img(src='@/assets/curso/temas/intro/img1.png', alt='' style="width: 400px").m-auto
              .col-xl.caja-1_p
                p.mb-0 El aprendizaje se orienta a aplicar procedimientos, diligenciar registros e interpretar indicadores para comprobar el estado de los animales y el funcionamiento de los recursos. Las decisiones deben sustentarse en información individual, antecedentes de procedencia y resultados de seguimiento. Los ejemplos y formatos son herramientas pedagógicas que deben ajustarse a las características de la explotación.
          p.mb-0 El desarrollo de contenidos relaciona la selección y el ingreso del pie de cría con el transporte, la recepción, la cuarentena y la adaptación, e integra registros, criterios de aceptación y seguimiento de resultados para sustentar decisiones sobre la incorporación de reproductores, así como la instalación y ubicación de los animales. Los temas de evaluación y seguimiento del proceso, y registros y trazabilidad se desarrollan en un anexo del componente formativo.
        .col-xl-auto.col-md-9(data-aos="fade-left")
          figure
            img(src='@/assets/curso/temas/intro/img2.png', alt='' style="max-width: 400px").m-auto

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
