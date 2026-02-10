import { useRouter } from 'next/router';0

export default function Page() {
 const router = useRouter();
 const {q} = router.query;
 return <div>search page{q}</div>;
}
