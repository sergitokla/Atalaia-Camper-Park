export const renderGallery = () => {
  const images = [
    'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1533873984035-25970ab07461?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1496080174650-637e3f22fa03?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1515404929826-76fff9fef6fe?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1528150177508-7cc0c36cda5c?auto=format&fit=crop&q=80&w=800'
  ];

  return `
    <section id="galeria" class="container">
      <h2 class="section-title">Momentos Atalaia</h2>
      <div class="gallery-grid">
        ${images.map((img, i) => `
          <div class="gallery-item glass">
            <img src="${img}&fm=webp" alt="Imagen del camping ${i + 1}" loading="lazy" width="800" height="500" class="lightbox-trigger" style="cursor: pointer; aspect-ratio: 16/10; object-fit: cover;">
          </div>
        `).join('')}
      </div>
    </section>
  `;
};
