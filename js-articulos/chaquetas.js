if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(chaquetas);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(chaquetas);
  });
}