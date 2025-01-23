'use client'
import React, { useState, useEffect, useCallback } from "react";
import Link from 'next/link';
import Image from "next/image";

import Autores from "./components/autores";
import Letras from "./components/letras";
import Sobre from "./components/sobre";

import stylesheet from '@/styles/main.scss'

const IndexPage = () => {
    const [timeout, setTimeoutState] = useState(false);
    const [componentTimeout, setComponentTimeout] = useState(false);
    const [component, setComponent] = useState("");
    const [loading, setLoading] = useState("is-loading");

    useEffect(() => {
        const timeoutId = setTimeout(() => {
            setLoading("");
        }, 100);

        return () => clearTimeout(timeoutId);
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
          className={`${component === id ? "active" : ""} ${componentTimeout ? "timeout" : ""} ${component === "letras" ? "expand" : ""}`}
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
                    <div className="logo">
                    <Image src="/images/cuchi6.png" width={1000} height={1000} style={{ width: '100%', height: '100%' }} alt="Imagen Sobre el cancionero" />
                    </div>
                    <div className="content">
                        <div className="inner">
                            <h1>Cancionero Digital</h1>
                            <p>de música folklorica argentina</p>
                        </div>
                    </div>
                    <nav>
                        <ul>
                            <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('letras')}}>Letras</button></li>
                            <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('autores')}}>Autores</button></li>
                            <li><button onClick={(ev) => {ev.preventDefault();handleOpenComponent('sobre')}}>El cancionero</button></li>
                        </ul>
                    </nav>
                </header>

                {/* Main */}
                <div id="main" style={{ display: timeout ? "flex" : "none" }}>
                    {renderComponent("letras", <Letras />)}
                    {renderComponent("autores", <Autores />)}
                    {renderComponent("sobre", <Sobre />)}
                </div>
                
                {/* Footer */}
                <footer id="footer" style={timeout ? {display: 'none'} : {}}>
                    <p className="copyright">cortesía de <a href="https://vallisto.digital" target="_blank">@vallisto.digital</a></p>
                </footer>
            </div>
            <div id="bg" />
        </div>
    );
};

export default IndexPage;
