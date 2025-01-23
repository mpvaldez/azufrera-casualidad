import React, { useEffect, useState } from "react";
import Link from "next/link";
import letras from "@/content/letras";


const Letras = () => {
  return (
    <div>
      <h2 className="major">Letras</h2>

        {letras.map((nota, index) => (<Link href={`/letras/${nota.slug}`} key={index}>
              <h4>{nota.title} - {nota.authors.join(", ")}</h4>
          </Link>
        ))}

    </div>
  );
};

export default Letras;