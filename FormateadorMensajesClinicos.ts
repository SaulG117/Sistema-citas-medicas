// src/modules/notificaciones/FormateadorMensajesClinicos.ts
import {
  ContextoEventoDTO,
  DestinatarioDTO,
  TipoEventoClinico,
} from './ICanalNotificacion';

export class FormateadorMensajesClinicos {
  public formatear(
    evento: TipoEventoClinico,
    destinatario: DestinatarioDTO,
    contexto: ContextoEventoDTO
  ): string {
    switch (evento) {
      case TipoEventoClinico.CONFIRMACION_CITA:
        return `Confirmación Cita #${contexto.idCita}: Estimado/a ${destinatario.nombre}, su consulta de ${contexto.especialidad} con ${contexto.nombreContraparte} quedó agendada para el ${contexto.fechaHora}.`;

      case TipoEventoClinico.CANCELACION_CITA:
        return `Aviso de Cancelación Cita #${contexto.idCita}: ${destinatario.nombre}, la cita programada para el ${contexto.fechaHora} ha sido cancelada y el horario fue liberado.`;

      case TipoEventoClinico.RESUMEN_AGENDA_MEDICO:
        return `Agenda Médica (${contexto.fechaHora}): Dr./Dra. ${destinatario.nombre}, tiene ${contexto.cantidadPacientesAgenda ?? 0} pacientes programados en su jornada.`;

      case TipoEventoClinico.ACTUALIZACION_TURNOS:
        return `Actualización de Horarios: Dr./Dra. ${destinatario.nombre}, se ha habilitado su bloque de atención (${contexto.bloqueHorario}) en el sistema.`;

      case TipoEventoClinico.RECORDATORIO_24H:
      default:
        return `Recordatorio 24h: Hola ${destinatario.nombre}, le recordamos su cita de ${contexto.especialidad} con ${contexto.nombreContraparte} mañana ${contexto.fechaHora}.`;
    }
  }
}
