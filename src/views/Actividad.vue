<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },

  data: () => ({
    cuestionario: {
      tema: 'Cuestionario de gestión del pie de cría cunícola',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> verificar la apropiación de conceptos sobre selección, transporte, recepción, cuarentena, adaptación, instalación, evaluación y trazabilidad del pie de cría cunícola.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto: '¿A qué orden taxonómico pertenece el conejo doméstico?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Lagomorpha.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Rodentia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Carnivora.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Artiodactyla.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto:
            '¿Cuál es el criterio más adecuado para seleccionar un reproductor?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el color del pelaje.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La integración de genética, salud, reproducción y bienestar.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Únicamente el tamaño corporal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La denominación de la raza.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Cuál es la duración aproximada de la gestación en la coneja?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '21 a 23 días.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '60 a 65 días.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '30 a 32 días.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: '114 días.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué raza se distingue por su pelaje corto, denso y aterciopelado?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Californiano.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Gigante de Flandes.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Nueva Zelanda Blanca.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Rex.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Cómo deben denominarse los conejos producto de cruzamientos locales sin caracterización formal?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Poblaciones locales o líneas adaptadas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Raza criolla oficial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Línea pura.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Raza Rex.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Qué práctica es correcta al manipular un conejo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Levantarlo por las orejas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Sostenerlo con soporte adecuado para todo el cuerpo.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Sujetarlo por la cola.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Arrastrarlo por las extremidades.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Cuál es la primera actividad del procedimiento de recepción?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Registrar la ubicación definitiva.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Clasificar los animales.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Preparar y desinfectar el área de recepción.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Incorporarlos al grupo reproductor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto:
            '¿Qué debe hacerse si el número de animales recibidos no coincide con los documentos?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ignorar la diferencia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Ajustar el registro sin verificar.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cerrar la recepción.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Registrar la diferencia y aclararla antes de cerrar la recepción.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Cómo se clasifica un animal con una alteración leve que requiere control antes de su incorporación?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Apto con seguimiento.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'No apto para reproducción.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Apto para ingreso.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Descartado.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto: '¿De qué depende la duración de la cuarentena?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'De un número fijo de días para todas las granjas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Del riesgo sanitario, la procedencia y el criterio veterinario.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Del color del pelaje.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Del tamaño de la camada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto: '¿Qué principio aplica en el área de aislamiento?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Compartir utensilios con la población residente.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Atender primero a los animales en aislamiento.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Usar equipos exclusivos o limpiarlos y desinfectarlos antes de otras áreas.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Permitir el libre ingreso de personas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Por qué deben evitarse los cambios bruscos de dieta durante la adaptación?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Porque aumentan el peso.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Porque mejoran la fertilidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Porque reducen el consumo de agua.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Porque pueden favorecer alteraciones digestivas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto:
            'Un conejo presenta torsión de cuello durante la adaptación. ¿Cuál es la acción inicial?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Separación y valoración veterinaria.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Esperar sin intervenir.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Cambiar la dieta.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Incorporarlo al grupo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Cuándo puede considerarse que un animal está adaptado?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Al cumplir un número de días.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cuando su sanidad, consumo, comportamiento y condición corporal son estables.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Cuando gana peso, aunque tenga lesiones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Al terminar el transporte.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Qué debe verificarse antes de introducir un animal en su alojamiento definitivo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo el color de la jaula.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La raza del vecino.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que el bebedero funcione y el alimento esté disponible.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La hora de llegada del proveedor.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto: 'En el código R-H-015, ¿qué indica la letra H?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Hembra.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Higiene.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Hospital.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Humedad.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            'Ingresan 20 reproductores y 1 presenta una lesión. ¿Cuál es la incidencia de lesiones?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '1 %.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '20 %.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: '10 %.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '5 %.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto: '¿Qué diferencia una acción correctiva de una corrección?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La acción correctiva elimina la causa para evitar la repetición.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La acción correctiva solo repara la avería.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'No existe diferencia.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La corrección siempre previene.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto: '¿Cuándo debe cerrarse una acción de mejoramiento?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Al asignar un responsable.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Cuando existe evidencia de que la situación fue solucionada o controlada.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Al ejecutar la actividad, sin verificar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Al final del año.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué norma establece los requisitos del Registro Sanitario de Predio Pecuario para las especies cunícola y cuyícola?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Ley 84 de 1989.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Resolución MADR 000205 de 2022.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Resolución ICA 12486 de 2023.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Ley 1774 de 2016.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
