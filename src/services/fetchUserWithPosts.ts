import axios from "axios";
import type { User } from "../intefaces/types";

// default async fonksiyon: Number parametre alır ve await kullanır
export default async function fetchUserWithPosts(userId: number): Promise<User> {
  if (typeof userId !== "number" || !Number.isFinite(userId)) {
    throw new TypeError("userId geçerli bir sayı olmalı.");
  }

  const userUrl = `https://jsonplaceholder.typicode.com/users/${userId}`;
  const postsUrl = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`;

  // İki isteği paralel yap
  const [userRes, postsRes] = await Promise.all([axios.get(userUrl), axios.get(postsUrl)]);

  // Kullanıcı + post'ları tek objede birleştirip dön
  return {
    ...userRes.data,
    posts: postsRes.data,
  };
}

 