import "@/styles/globals.css.js";
import Link from "next/link";
import { useRouter } from 'next/router';

export default function App({ Component, pageProps }) {
  const router = useRouter
  const handleNavigateToTest = () => {
    router.push("/test");
  }
  return (
    <>
      <header>
        <Link href="/">Home</Link>
        &nbsp;
        <Link href="/search?q=인셉션"prefetch={false}>
        Search</Link>
        &nbsp;
        <Link href="/movie/1">Movie</Link>
        &nbsp;
        
        <div>
          <button onClick={handleNavigateToTest}>Go to TEST</button>
        </div>
      </header>
      <Component {...pageProps} />
    </>
  );
}