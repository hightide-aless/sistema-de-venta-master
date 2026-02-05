if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(faldas);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(faldas);
  });
}