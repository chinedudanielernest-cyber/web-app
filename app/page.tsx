import Link from "next/link";

export default function Home() {
  return (
    <>
    <h1>Welcome to Next.js!</h1>
      <p>This is the home page of your Next.js application.</p>

      <Link href="/about">Go to about page</Link>
    </>
  );
}
