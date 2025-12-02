// app/[slug]/page.jsx
import { getAllPosts, getPostBySlug } from "@/lib/blog";
import { remark } from "remark";
import html from "remark-html";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogDetail({ params }) {
  const post = getPostBySlug(params.slug);
  const processedContent = await remark().use(html).process(post.content);
  const contentHtml = processedContent.toString();

  return (
    <article className="prose dark:prose-invert max-w-3xl mx-auto py-10 px-4">
      <h1>{post.title}</h1>
      <p className="text-gray-500">{post.date}</p>
      {post.image && <img src={post.image} alt={post.title} className="my-4 rounded" />}
      <div dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </article>
  );
}
