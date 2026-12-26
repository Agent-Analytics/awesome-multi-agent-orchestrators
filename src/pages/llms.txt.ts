import type { APIRoute } from "astro";
import { orchestrators } from "../data/orchestrators";
import { generateLlmsTxt } from "../lib/llms";
import { getPublishedNewsPosts } from "../lib/news";

export const GET: APIRoute = async () => {
  const posts = await getPublishedNewsPosts();

  return new Response(
    generateLlmsTxt(
      orchestrators,
      posts.map((post) => ({
        id: post.id,
        title: post.data.title,
        description: post.data.description,
        date: post.data.date
      }))
    ),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    }
  );
};
