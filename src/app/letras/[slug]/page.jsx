import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';

import stylesheet from '@/styles/main.scss'

import FloatingButton from './components/floattingButton';
import CloseButton from './components/closeButton';


export default async function Letra({ params }) {
    const { slug } = params;

    // Leer el archivo Markdown
    const markdownWithMeta = fs.readFileSync(
      path.join(process.cwd(), 'src/content/letras', `${slug}.md`),
      'utf-8'
    );
  
    // Parsear el contenido del archivo Markdown
    const { data: frontmatter, content } = matter(markdownWithMeta);

  return (
    <div className="body is-component-visible">
      
      <div id="wrapper">
        <div id="main" style={{ display: 'flex'}}>
            <article className='active' style={{ opacity: 1}}>
              <h2 className='major'>{frontmatter.title}</h2>
              <h5>{frontmatter.authors.join(', ')}</h5>
              <ReactMarkdown
                children={content}
                components={{
                  p: ({ node, ...props }) => <p {...props} style={{ whiteSpace: 'pre-wrap' }} />
                }}
              />
              <CloseButton />
            </article>

        </div>   
      </div>
      <div id="bg" />
      <FloatingButton />
    </div>
  );
};


// Generar rutas estáticas para los slugs
export async function generateStaticParams() {
    const files = fs.readdirSync(path.join(process.cwd(), 'src/content/letras'));
  
    // Crear un array de objetos con los slugs
    return files.map((filename) => ({
      slug: filename.replace('.md', ''),
    }));
  }
  