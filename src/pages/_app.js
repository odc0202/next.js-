import '@/styles/reset.css';
import "@/styles/globals.css.js"; // Vanilla Extract 전역 스타일 import
import GlobalLayout from "@/components/layouts/GlobalLayout";

export default function App({ Component, pageProps }) {
  return (
    <GlobalLayout>
      <Component {...pageProps} />
    </GlobalLayout>
  );
}