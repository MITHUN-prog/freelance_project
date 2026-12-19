import GarmentArt from './GarmentArt';

export const GALLERY_VIEWS = 4;

/** Shows an uploaded photo if the product has one, otherwise the illustrated garment. */
export default function ProductImage({ product, view = 0, color, className = '' }) {
  const uploaded = product.images?.[view];
  if (uploaded) {
    return <img src={uploaded} alt={`${product.name} view ${view + 1}`} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  }
  if (product.images?.length && view >= product.images.length) {
    // fall back to the first photo if gallery index exceeds uploads
    return <img src={product.images[0]} alt={product.name} className={`h-full w-full object-cover ${className}`} loading="lazy" />;
  }
  return (
    <GarmentArt
      category={product.category}
      base={color || product.colors[0]?.hex}
      accent={product.accent}
      bg={product.bg}
      pattern={product.pattern}
      view={view}
      swatches={product.colors}
      className={className}
    />
  );
}

export const galleryCount = (product) => (product.images?.length ? product.images.length : GALLERY_VIEWS);
