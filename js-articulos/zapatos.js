if (typeof CrearTarjetaProductosInicio === 'function') {
  CrearTarjetaProductosInicio(zapatos);
} else {
  document.addEventListener('DOMContentLoaded', () => {
    if (typeof CrearTarjetaProductosInicio === 'function') CrearTarjetaProductosInicio(zapatos);
  });
}