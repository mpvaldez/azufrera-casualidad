'use client'
import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";

import Azufreros from "./components/azufreros";
import Historia from "./components/historia";
import SobreAzufrera from "./components/sobre-azufrera";
import Ubicacion from "./components/ubicacion";
import CTA from "./components/cta";

import stylesheet from '@/styles/main.scss'

const IndexPage = () => {
    const [timeout, setTimeoutState] = useState(false);
    const [componentTimeout, setComponentTimeout] = useState(false);
    const [component, setComponent] = useState("");
    const [loading, setLoading] = useState("is-loading");
    const [bgImage, setBgImage] = useState("");

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setLoading("");
        }, 100);

        return () => clearTimeout(timeoutId);
    }, []);

    useEffect(() => {
        const bgImages = ["/images/bg/1.jpg", "/images/bg/3.jpg", "/images/bg/4.jpg"];
        const randomImage = bgImages[Math.floor(Math.random() * bgImages.length)];
        setBgImage(randomImage);
    }, []);

    const handleOpenComponent = useCallback((component) => {
        setComponent(component);

        setTimeout(() => setTimeoutState(true), 325);
        setTimeout(() => setComponentTimeout(true), 350);
    }, []);

    const handleCloseComponent = useCallback(() => {
        setComponentTimeout(false);

        setTimeout(() => setTimeoutState(false), 325);
        setTimeout(() => {
            setComponent("");
        }, 350);
    }, []);

    const renderComponent = (id, content) => (
        <article
          id={id}
          className={`${component === id ? "active" : ""} ${componentTimeout ? "timeout" : ""} expand`}
          style={{ display: component === id ? "block" : "none" }}
        >
          {content}
          <button
            className="close"
            onClick={handleCloseComponent}
            aria-label="Cerrar"
            role="button"
          ></button>
        </article>
      );    

    return (
        <div className={`body ${loading} ${component !== "" ? "is-component-visible" : ""}`}>
            <div id="wrapper">
                {/* Header and Nav */}
                <header id="header" style={timeout ? {display: 'none'} : {}}>
                    {/* <div className="logo">
                    <Image src="/images/trencito.jpeg" width={1000} height={1000} style={{ width: '100%', height: '100%' }} alt="Imagen Sobre el cancionero" />
                    </div>
               */}
                    <nav>
                        <ul>
                            <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('sobre-azufrera')}}>
                                <i className="bi bi-minecart-loaded" aria-hidden="true"></i> La azufrera
                                </button>
                            </li>
                            <li>
                                <button onClick={(ev) => {ev.preventDefault();handleOpenComponent('ubicacion')}}>
                                    <i className="bi bi-geo-alt" aria-hidden="true"></i> Ubicación
                                </button>
                            </li>
                            <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('historia')}}>
                                <i className="bi bi-book" aria-hidden="true"></i> Historia
                                </button></li>
                            {/* <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('azufreros')}}>Azufreros</button></li> */}
                            {/* <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('cta')}}>Tu memoria</button></li> */}
                        </ul>
                    </nav>      
                    <div className="content">
                        <div className="inner">
                            <h2>Establecimiento azufrero salta</h2>
                            <p>memoria viva de una vida en la mina</p>
                        </div>
                    </div>
                </header>

                {/* Main */}
                <div id="main" style={{ display: timeout ? "flex" : "none" }}>
                    {renderComponent("sobre-azufrera", <SobreAzufrera />)}
                    {renderComponent("ubicacion", <Ubicacion />)}
                    {renderComponent("historia", <Historia />)}
                    {/* {renderComponent("azufreros", <Azufreros />)} */}
                    {/* {renderComponent("cta ", <CTA />)} */}
                </div>
                
                {/* Footer */}
                <footer id="footer" style={timeout ? {display: 'none'} : {}}>
                    <p className="copyright"><a href="https://instagram.com/joelajalla" target="_blank">📷 y 🛠️ @joelajalla</a></p>
                </footer>
            </div>
            <div id="bg" style={{ "--bg-image": `url(${bgImage})` }} />
        </div>
    );
};

export default IndexPage;
