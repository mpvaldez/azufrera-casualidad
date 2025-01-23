const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const letrasDir = path.join(__dirname, 'src/content/letras');
const outputFilePath = path.join(__dirname, 'src/content/letras.json');

const generateLetrasJson = () => {
  const files = fs.readdirSync(letrasDir);

  const letras = files.reverse().map(filename => {
    const filePath = path.join(letrasDir, filename);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const { data: frontmatter, content } = matter(fileContent);

    return {
      slug: filename.replace('.md', ''),
      title: frontmatter.title,
      authors: frontmatter.authors,
      date: frontmatter.date,
    };
  });

  fs.writeFileSync(outputFilePath, JSON.stringify(letras, null, 2));
  console.log(`Letras JSON generated at ${outputFilePath}`);
};

generateLetrasJson();