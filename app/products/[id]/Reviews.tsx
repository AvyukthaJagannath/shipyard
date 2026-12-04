export default function Reviews({ productName }: { productName: string }) {
  return (
    <section className="reviews" style={{ marginTop: "2rem" }}>
      <h2>Customer Reviews for {productName}</h2>
      <p>★★★★★ 4.8 / 5 — Verified buyers love the build quality and battery life.</p>
    </section>
  );
}