import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

import stylesheet from '@/styles/main.scss'


import Body from './components/body';

export default async function Letra({ params }) {
    const { slug } = params;
    const currentHost = process.env.NEXT_PUBLIC_HOST || 'http://localhost:3000';
    const res = await fetch(`${currentHost}/letras/${slug}.md`);
    if (!res.ok) {
      return <div>Error al cargar el contenido.</div>;
    }

    const markdownWithMeta = await res.text();
  
    // Parsear el contenido del archivo Markdown
    const { data: frontmatter, content } = matter(markdownWithMeta);


    const data = {...frontmatter, content}


    


  return (
    <div className="body is-component-visible">
      <Body data={data} />

      <div id="bg" />
    </div>
  );
};


// Generar rutas estáticas para los slugs
export async function generateStaticParams() {
    // const files = fs.readdirSync(path.join(process.cwd(), '/public/letras'));
    // return files.map((filename) => ({
    //   slug: filename.replace('.md', ''),
    // }));
  
    // Retorna un array de objetos con los slugs de las letras que se encuentran en el archivo letras.json que está en la carpeta public
  const letrasFilePath = path.join(process.cwd(), '/public/letras.json');
  const letrasFile = fs.readFileSync(letrasFilePath, 'utf-8');
  const letras = JSON.parse(letrasFile);

  return letras.map((letra) => ({
    slug: letra.slug,
  }));
  }
  