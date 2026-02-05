if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(pantalones);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(pantalones);
  });
}