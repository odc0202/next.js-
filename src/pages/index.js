import Link from 'next/link';
import { useState } from 'react';
import * as styles from '@/styles/home.css';
import SearchLayout from "@/layouts/SearchLayout";


export default function Home() {
  const [recommendation, setRecommendation] = useState(null);

  const fetchRecommendation = async () => {
    try {
      const res = await fetch('/api/recommend');
      const data = await res.json();
      setRecommendation(data);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>인생 영화를 찾아보세요!</h1>

      <button onClick={fetchRecommendation} className={styles.button}>
        오늘의 추천 영화 받기
      </button>

      {recommendation && (
        <div className={styles.result}>{recommendation.title}</div>
      )}

      <div className={styles.searchLink}>
        <Link href="/search">검색 페이지로 이동하기</Link>
      </div>
    </div>
  );
}
Home.getLayout = (page) => {
  return <SearchLayout>{page}</SearchLayout>;
};