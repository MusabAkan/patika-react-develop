import { useEffect, useState } from "react";
import fetchUserWithPosts from "../services/fetchUserWithPosts";
import type { User } from "../intefaces/types";


export default function UserData({ userId }: { userId: number }) {
  const [data, setData] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]   = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const res = await fetchUserWithPosts(userId);
        if (mounted) setData(res);
      } catch (e: any) {
        if (mounted) setError(e?.message ?? "Bilinmeyen hata");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => { mounted = false; };
  }, [userId]);

  if (loading) return <p>Yükleniyor…</p>;
  if (error)   return <p style={{ color: "crimson" }}>Hata: {error}</p>;
  if (!data)   return <p>Kullanıcı bulunamadı.</p>;

  return (
    <div style={{ border: "1px solid #eee", borderRadius: 12, padding: 16 }}>
      <h2 style={{ marginBottom: 4 }}>{data.name}</h2>
      <div style={{ opacity: 0.8, marginBottom: 8 }}>{data.email} • {data.phone}</div>
      <div style={{ marginBottom: 8 }}>
        <strong>Adres:</strong> {data.address.street}, {data.address.city} {data.address.zipcode}
      </div>
      <div style={{ margin: "8px 0" }}>
        <strong>Şirket:</strong> {data.company.name} — {data.company.catchPhrase}
      </div>

      <h3 style={{ marginTop: 16 }}>Gönderiler</h3>
      <ul>
        {data.posts?.map(p => (
          <li key={p.id}><b>{p.title}</b>: {p.body}</li>
        ))}
      </ul>
    </div>
  );
}
