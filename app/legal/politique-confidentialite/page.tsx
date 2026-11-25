// fichier app/legal/politique-confidentialite/page.tsx
import { readFile } from 'fs/promises';
import path from 'path';

export const metadata = {
  title: 'Politique de Confidentialité | FVSOFT1963',
};

export default async function PolitiqueConfidentialitePage() {
  const filePath = path.join(process.cwd(), 'public', 'legal', 'politique-confidentialite-fr.txt');
  let content = 'Document introuvable.';

  try {
    const raw = await readFile(filePath, 'utf-8');
    content = raw.replace(
      /\[([^\]]+)\]\(([^)]+)\)/g, 
      '<a href="$2" class="text-blue-600 dark:text-blue-400 underline hover:text-blue-800 dark:hover:text-blue-300">$1</a>'
    );
  } catch (error) {
    console.error('Erreur lecture fichier politique de confidentialité:', error);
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