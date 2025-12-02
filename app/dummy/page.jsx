// "use client";

// import BlogInfo from "@/components/BlogInfo";

// export default function Dashboard()
// {
//     return <BlogInfo/>;
// }



 
import React from 'react';
import BlogInfo from '@/components/BlogInfo';

const DummyPage = () => {
  return (
    <div>
    
      <BlogInfo />
    </div>
  );
};

export default DummyPage;

// "use client";

// import { signOut } from "next-auth/react";
// import { useRouter } from "next/navigation";
// import { useSession } from "next-auth/react";
// import { useEffect, useState } from "react";

// export default function BlogInfo() {
//     const router = useRouter();
//     const { data: session } = useSession();
//     const [blog, setBlog] = useState(null);

//     const handleLogout = async () => {
//         await signOut();
//         router.push('/login'); // Redirect to the login page after logout
//     };

//     useEffect(() => {
//         const fetchBlog = async () => {
//             if (session?.user?.email) {
//                 const response = await fetch(`/api/blog?email=${session.user.email}`);
//                 const data = await response.json();
//                 setBlog(data.blog);
//             }
//         };
//         fetchBlog();
//     }, [session]);

//     return (
//         <div className="flex flex-col items-center p-2 bg-white-400 text-white">
//             <div className="flex justify-between items-center w-full mb-0">
//                 <div className="flex flex-col ml-16">
//                     <span className="text-lg text-red-600">Welcome, <span className="font-bold">{session?.user?.name}</span></span>
//                 </div>
//                 <button onClick={handleLogout} className="bg-red-600 text-white font-bold px-6 py-2 rounded hover:bg-red-700 transition">
//                     Log Out
//                 </button>
//             </div>
//             <div className="flex flex-col ml-16">
//                 <h2 className="text-2xl font-bold mb-4 text-gray-900 text-center">Blog Content</h2>
//                 {blog ? (
//                     <div>
//                         <h3 className="text-lg text-red-600">Title: <span className="font-bold">{blog.title}</span></h3>
//                         <h4 className="text-lg text-red-600">Description: <span className="font-bold">{blog.description}</span></h4>
//                         <p className="text-lg text-red-600">Content: <span className="font-bold">{blog.content}</span></p>
//                         <img src={blog.image} alt="Blog Image" className="mt-4" />
//                     </div>
//                 ) : (
//                     <p className="text-lg text-red-600">No blog content available.</p>
//                 )}
//             </div>
//         </div>
//     );
// }


// import { connectMongoDB } from "@/lib/mongodb";
// import Blog from "@/models/blog";
// import { NextResponse } from "next/server";

// export async function GET(req) {
//     const { searchParams } = new URL(req.url);
//     const email = searchParams.get("email");

//     try {
//         await connectMongoDB();
//         const blog = await Blog.findOne({ email }).populate('author', 'name'); // Populate author name if needed

//         if (!blog) {
//             return NextResponse.json({ message: "No blog found." }, { status: 404 });
//         }

//         return NextResponse.json({ blog }, { status: 200 });
//     } catch (error) {
//         return NextResponse.json(
//             {
//                 message: "An error occurred while fetching the blog."
//             },
//             { status: 500 }
//         );
//     }
// }

