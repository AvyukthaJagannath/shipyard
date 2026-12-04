import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "../../components/ProductCard";
import {
  getProduct,
  products,
  relatedProducts,
  type Product,
} from "../../data/products";

const Reviews = dynamic(() => import("./Reviews"), {
  loading: () => <p className="status">Loading reviews…</p>,
});

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);
  if (!product) {
    return { title: "Product Not Found | ShipYard" };
  }
  return {
    title: `${product.name} | ShipYard`,
    description: product.description,
  };
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = getProduct(params.id);

  if (!product) {
    notFound();
  }

  const related = relatedProducts(product);

  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to products
      </Link>

      <div className="product-detail">
        <div className="product-image-wrap">
          <Image
            src={product.image}
            alt={product.name}
            width={720}
            height={540}
            priority
          />
        </div>

        <div className="product-info">
          <span className="badge">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="price">${product.price}</p>
          <p className="description">{product.description}</p>
          <button className="buy-btn">Add to Cart</button>
        </div>
      </div>

      <Reviews />

      {related.length > 0 && (
        <section className="related-section">
          <h2>Related Products</h2>
          <div className="product-grid">
            {related.map((item: Product) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}