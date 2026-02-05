if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(gafas);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(gafas);
  });
}