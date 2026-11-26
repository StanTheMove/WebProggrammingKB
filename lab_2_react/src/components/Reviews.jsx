import { useEffect, useState } from "react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const VARIANT = 22;

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${VARIANT}/comments`)
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="my-6 p-6 rounded-xl shadow">
      <h2 className="text-2xl font-bold mb-4">Відгуки роботодавців</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {reviews.map((item) => (
          <div key={item.id} className="p-4 border rounded-lg">
            <h3 className="font-semibold">{item.name}</h3>
            <p className="text-xs opacity-70 mb-2">{item.email}</p>
            <p className="text-sm">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}