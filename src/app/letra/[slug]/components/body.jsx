'use client'
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

import CloseButton from './closeButton';
import FloatingButton from './floattingButton';

const Body = ({data}) => {

    const [verAcordes, setVerAcordes] = useState(false)


    const processTexto = (texto) => {
        if (verAcordes) {
            return texto.replace(/{.*?}/g, '|');
        } else {
            return texto.replace(/{.*?}/g, '');
        }
      }

    return (
        <div id="wrapper">
        <div id="main" style={{ display: 'flex'}}>
            <article className='active' style={{ opacity: 1}}>
              <h2 className='major'>{data.title}</h2>
              <h5>{data.authors.join(', ')}</h5>

              <ReactMarkdown
                children={processTexto(data.content)}
                components={{
                  p: ({ node, ...props }) => (
                    <p {...props} style={{ whiteSpace: 'pre-wrap' }}>
                      {Array.from(props.children).map((caracter, i) => caracter === "|" ? <span key={i} style={{color: 'red'}}>{caracter}</span> : caracter)}
                    </p>
                  )
                }}
              />
              <CloseButton />
            </article>
            <FloatingButton verAcordes={verAcordes} setVerAcordes={setVerAcordes}  />
        </div>   
      </div>
    )
}
export default Body