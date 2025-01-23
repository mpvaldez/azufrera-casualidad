import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import ReactMarkdown from 'react-markdown';

import stylesheet from '@/styles/main.scss'

import FloatingButton from '@/components/floattingButton';


export async function getStaticPaths() {
  const files = fs.readdirSync(path.join(process.cwd(), 'src/content/letras'));

  const paths = files.map(filename => ({
    params: {
      slug: filename.replace('.md', '')
    }
  }));

  return {
    paths,
    fallback: false
  };
}

export async function getStaticProps({ params: { slug } }) {
  const markdownWithMeta = fs.readFileSync(path.join(process.cwd(), 'src/content/letras', `${slug}.md`), 'utf-8');
  const { data: frontmatter, content } = matter(markdownWithMeta);
  const title = frontmatter.title
  const authors = frontmatter.authors

  return {
    props: {
      title,
      content,
      authors
    }
  };
}



const Letra = ({ title, authors, content }) => {

  return (
    <div className="body is-component-visible">
      
      <div id="wrapper">
        <div id="main" style={{ display: 'flex'}}>
            <article className='active' style={{ opacity: 1}}>
              <h2 className='major'>{title}</h2>
              <h5>{authors.join(', ')}</h5>
              <ReactMarkdown
                children={content}
                components={{
                  p: ({ node, ...props }) => <p {...props} style={{ whiteSpace: 'pre-wrap' }} />
                }}
              />
              <button
                className="close"
                onClick={() => window.location.href = '/'}
                aria-label="Ir a la página principal"
                role="button"
              >
              </button>
            </article>

        </div>   
      </div>
      <div id="bg" />
      <FloatingButton />
    </div>
  );
};

export default Letra;
