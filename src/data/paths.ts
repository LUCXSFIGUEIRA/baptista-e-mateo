// Caminho de arquivos de /public respeitando o `base` (necessário no GitHub Pages).
export const asset = (file: string) =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${file.replace(/^\//, '')}`;
