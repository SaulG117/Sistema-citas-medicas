// Fragmento refactorizado en ServicioNotificacion.ts
import { FormateadorMensajesClinicos } from './FormateadorMensajesClinicos';
import {
  ContextoEventoDTO,
  DestinatarioDTO,
  ICanalNotificacion,
  ResultadoEnvio,
  TipoEventoClinico,
} from './ICanalNotificacion';

export class ServicioNotificacion {
  private estrategiaCanal: ICanalNotificacion;
  private formateador: FormateadorMensajesClinicos;
  private historialAuditorias: ResultadoEnvio[] = [];

  constructor(
    estrategiaInicial: ICanalNotificacion,
    formateador: FormateadorMensajesClinicos = new FormateadorMensajesClinicos()
  ) {
    this.estrategiaCanal = estrategiaInicial;
    this.formateador = formateador;
  }

  public setEstrategiaCanal(nuevaEstrategia: ICanalNotificacion): void {
    this.estrategiaCanal = nuevaEstrategia;
  }

  public async procesarNotificacion(
    evento: TipoEventoClinico,
    destinatario: DestinatarioDTO,
    contexto: ContextoEventoDTO
  ): Promise<ResultadoEnvio> {
    const mensajeBase = this.formateador.formatear(evento, destinatario, contexto);
    const respuestaCanal = await this.estrategiaCanal.enviar(destinatario, mensajeBase);

    const registro: ResultadoEnvio = {
      exitoso: respuestaCanal.exitoso,
      evento,
      canalUtilizado: this.estrategiaCanal.obtenerNombreCanal(),
      fechaEnvio: new Date(),
      mensajeGenerado: mensajeBase,
      codigoReferencia: respuestaCanal.codigoReferencia,
      motivoFallo: respuestaCanal.motivoFallo,
    };

    this.historialAuditorias.push(registro);
    return registro;
  }
}
