if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(camisetas);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(camisetas);
  });
}