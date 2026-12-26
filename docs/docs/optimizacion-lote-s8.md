// Fragmento de optimización en GestionCitasController.ts
private formateadorCompartido = new FormateadorMensajesClinicos();

public async notificarLoteClinico(
  items: Array<{
    evento: TipoEventoClinico;
    destinatario: DestinatarioDTO;
    contexto: ContextoEventoDTO;
    canalPreferido: CanalPreferido;
    habilitarRespaldoEmail?: boolean;
  }>,
  tamanoLote = 10
): Promise<ResultadoEnvio[]> {
  const resultados: ResultadoEnvio[] = [];

  for (let i = 0; i < items.length; i += tamanoLote) {
    const lote = items.slice(i, i + tamanoLote);
    const parciales = await Promise.all(
      lote.map((item) =>
        this.notificarEventoClinico(
          item.evento,
          item.destinatario,
          item.contexto,
          item.canalPreferido,
          item.habilitarRespaldoEmail ?? false
        )
      )
    );
    resultados.push(...parciales);
  }

  return resultados;
}
