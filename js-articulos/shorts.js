if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(shorts);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(shorts);
  });
}