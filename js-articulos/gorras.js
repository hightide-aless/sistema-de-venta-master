if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(gorras);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(gorras);
  });
}