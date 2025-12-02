import { MongoClient } from "mongodb";

const MONGO_URI = "mongodb+srv://aabhathoke:qqPY4tYwjmuYMvqY@cluster0.u02dm.mongodb.net/Project0";
const DB_NAME = "Project0";

export async function GET() {
  try {
    const client = await MongoClient.connect(MONGO_URI);
    const db = client.db(DB_NAME);
    const collection = db.collection("blogs");

    const blogs = await collection.find({}).toArray();
    client.close();

    return new Response(JSON.stringify(blogs), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Failed to fetch blogs" }), { status: 500 });
  }
}


// // app/api/blogs.js

// import { connectMongoDB } from "@/lib/mongodb";
// import Blog from "@/models/blog";
// import { NextResponse } from "next/server";

// export async function GET(req) {
//   const { searchParams } = new URL(req.url);
//   const email = searchParams.get("email");

//   try {
//     await connectMongoDB();
//     const blogs = await Blog.find({ email:"abcd@gmail.com" }); // Filter blogs based on the provided email

//     if (blogs.length === 0) {
//       return NextResponse.json({ message: "No blogs found." }, { status: 404 });
//     }

//     return NextResponse.json(blogs, { status: 200 });
//   } catch (error) {
//     return NextResponse.json(
//       {
//         message: "An error occurred while fetching the blogs."
//       },
//       { status: 500 }
//     );
//   }
// }