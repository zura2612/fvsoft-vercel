// fichier app/legal/mentions-legales/page.tsx
import { readFile } from 'fs/promises';
import path from 'path';

export const metadata = {
  title: 'Mentions Légales | FVSOFT1963',
};

export default async function MentionsLegalesPage() {
  // Extension corrigée en .txt
  const filePath = path.join(process.cwd(), 'public', 'legal', 'mentions-legales-fr.txt');
  let content = 'Document introuvable.';

  try {
    const raw = await readFile(filePath, 'utf-8');
    // Convertit uniquement les liens [texte](url) en balises <a> cliquables
    // Cette opération ne modifie pas les retours à la ligne du texte original
    content = raw.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g, 
      '<a href="$2" class="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300">$1</a>'
    );
  } catch (error) {
    console.error('Erreur lecture fichier mentions légales:', error);
  }

  return (
    <main className="flex-1 w-full py-12 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-950">
      <div className="max-w-3xl mx-auto">
        <div 
          className="whitespace-pre-wrap font-sans text-sm sm:text-base text-gray-800 dark:text-gray-200 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: content }} 
        />
      </div>
    </main>
  );
}