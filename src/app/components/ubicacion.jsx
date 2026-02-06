import React from "react";

const Ubicacion = () => {
  return (
    <div>
      <h2 className="major">Ubicación</h2>

      <span className="image left" style={{ width: "28%", maxWidth: "28%" }}>
        <img
          src="/images/archivo/IMG_6189.JPG"
          alt="Fotos de trabajadores durante un viaje en colectivo a la casualidad"
          style={{ width: "100%" }}
        />
      </span>

      <p>
        La Azufrera se encuentra a 4180 msnm. Está a: 518 Km de la Ciudad de
        Salta; 323 km de San Antonio de los Cobres; y, 130 km de Tolar Grande.
      </p>

      <a
        className="button"
        href="https://maps.google.com/?q=-25.030005960851728,-68.2176167978257"
        target="_blank"
        rel="noreferrer"
        style={{ boxShadow: "inset 0 0 0 1px currentColor" }}
      >
        ir al mapa
      </a>

      <h3 className="mt-3">PARA LLEGAR A LA CASUALIDAD</h3>
      <p>
        Durante su funcionamiento, las familias y trabajadores llegaban a través
        del ferrocarril Belgrano por el Ramal C-14. Partían desde la Estación
        Balcarce de la Ciudad de Salta, pasando por la Quebrada del Toro hasta
        llegar a San Antonio de los Cobres, Olacapato, Pocitos, Tolar Grande y
        tras un día entero de viaje a la Estación de Caipe, allí se subían a un
        colectivo que recorría 69 km hasta llegar al campamento.
      </p>
      <span className="image right" style={{ width: "28%", maxWidth: "28%" }}>
        <img
          src="/images/archivo/IMG_6190.JPG"
          alt="Foto de personas en diferentes vehiculos en la mina"
          style={{ width: "100%" }}
        />
      </span>      
      <p>
        Hoy en día, sin la red ferroviaria disponible, para llegar hasta allí, se
        debe ir en vehículo por la Ruta 51 hasta llegar al cruce con la ruta
        provincial 27 que dirige a Tolar Grande. Desde allí, el camino empieza a
        tornarse complicado, pero con las empresas mineras operativas de la zona,
        la ruta 27 sigue siendo la que conecta a Mina La Casualidad.
      </p>


    </div>
  );
};

export default Ubicacion;
