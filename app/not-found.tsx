import Link from "next/link";

export default function NotFound() {
  return (
    <section
      className="container"
      style={{ padding: "72px 0", textAlign: "center" }}
    >
      <h1 className="font-serif" style={{ fontSize: 32, marginBottom: 8 }}>
        Page Not Found
      </h1>
      <p style={{ color: "var(--muted)", marginBottom: 20 }}>
        The kurti or page you were looking for could not be found.
      </p>
      <Link href="/" className="btn btn-primary">
        Back to Kurti Collection
      </Link>
    </section>
  );
}
