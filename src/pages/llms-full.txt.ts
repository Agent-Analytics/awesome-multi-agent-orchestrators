import type { APIRoute } from "astro";
import { orchestrators } from "../data/orchestrators";
import { generateLlmsFullTxt } from "../lib/llms";
import { getPublishedNewsPosts } from "../lib/news";

export const GET: APIRoute = async () => {
  const posts = await getPublishedNewsPosts();

  return new Response(
    generateLlmsFullTxt(
      orchestrators,
      posts.map((post) => ({
        id: post.id,
        title: post.data.title,
        description: post.data.description,
        date: post.data.date,
        body: post.body,
        category: post.data.category,
        tags: post.data.tags,
        playerSlug: post.data.playerSlug,
        sourceName: post.data.sourceName,
        sourceUrl: post.data.sourceUrl,
        directAnswer: post.data.directAnswer
      }))
    ),
    {
      headers: {
        "Content-Type": "text/plain; charset=utf-8"
      }
    }
  );
};
