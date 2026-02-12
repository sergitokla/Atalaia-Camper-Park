export const renderBooking = () => {
    return `
    <div id="booking" class="booking-widget glass">
      <div class="input-group">
        <label for="checkin">Entrada</label>
        <input type="date" id="checkin" name="checkin" required>
      </div>
      <div class="input-group">
        <label for="checkout">Salida</label>
        <input type="date" id="checkout" name="checkout" required>
      </div>
      <div class="input-group">
        <label for="guests">Huéspedes</label>
        <input type="number" id="guests" name="guests" min="1" max="10" value="1">
      </div>
      <div class="input-group">
         <span class="sr-only">Confirmar reserva</span>
         <button type="submit" class="btn-primary" style="margin-top: auto;">
          <i class="bi bi-search"></i>
          VER DISPONIBILIDAD
         </button>
      </div>
    </div>
  `;
};
