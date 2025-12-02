"use client"; // Marking it as a client component

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { useSession } from "next-auth/react"; // Import session

const Blog = () => {
    const { data: session } = useSession(); // Get session data
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        if (session) {
            fetch(`/api/blogs?email=${session.user.email}`)
                .then((res) => res.json())
                .then((data) => {
                    if (data.blog) {
                        setBlogs([data.blog]); // Set blogs if found
                    }
                })
                .catch((error) => console.error("Error fetching blogs:", error));
        }
    }, [session]); // Fetch blogs when session changes

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-3xl font-bold text-center mb-8">Blog</h1>
            {session ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.length > 0 ? (
                        blogs.map((blog) => (
                            <div key={blog.slug} className="rounded-lg shadow-lg overflow-hidden transition-transform transform hover:scale-105 dark:border-2">
                                <img src={blog.image} alt={blog.title} className="w-full h-64 object-cover" />
                                <div className="p-4">
                                    <h2 className="text-xl font-semibold mb-2">{blog.title}</h2>
                                    <p className="mb-2">{blog.description}</p>
                                    <p className="text-sm italic mb-2">{`By ${blog.author} on ${new Date(blog.date).toLocaleDateString()}`}</p>
                                    <Link href={`/blogpost/${blog.slug}`} className={buttonVariants({ variant: "outline" })}>
                                        Click here
                                    </Link>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-gray-500">No blogs found. Start writing!</p>
                    )}
                </div>
            ) : (
                <p className="text-center text-red-500">Please log in to view blogs.</p>
            )}
        </div>
    );
};

export default Blog;
