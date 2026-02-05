if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(joyerias);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(joyerias);
  });
}