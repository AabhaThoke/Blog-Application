"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function BlogInfo() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch blogs from API
  const fetchBlogs = async () => {
    try {
      const res = await fetch("/api/blogs"); // Ensure this API route exists
      if (!res.ok) throw new Error("Failed to fetch blogs");

      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) return <p>Loading blogs...</p>;
  if (error) return <p>Error: {error}</p>;

  // Group blogs by author
  const groupedBlogs = blogs.reduce((acc, blog) => {
    const author = blog.author;
    if (!acc[author]) {
      acc[author] = [];
    }
    acc[author].push(blog);
    return acc;
  }, {});

  return (
    <div className="container">
      <h1 className="text-center text-3xl font-bold mb-8">Blog Content</h1>
      {Object.entries(groupedBlogs).map(([author, authorBlogs]) => (
        <div key={author} className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Author: {author}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {authorBlogs.map((blog) => (
              <div key={blog._id} className="rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105">
                <img src={blog.image} alt={blog.title} className="w-full h-64 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
                  {/* Navigate to blog details page */}
                  <Link href={`/blog-details/${blog._id}`} className="text-blue-500 underline">
                    Go to blog
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
