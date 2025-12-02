import { MongoClient, ObjectId } from "mongodb";
import { NextResponse } from "next/server";

const MONGO_URI = "mongodb+srv://aabhathoke:qqPY4tYwjmuYMvqY@cluster0.u02dm.mongodb.net/Project0";
const DB_NAME = "Project0";

export async function GET(req, { params }) {
    try {
        const id = (await params).id;
        console.log(id);

        const client = await MongoClient.connect(MONGO_URI);
        const db = client.db(DB_NAME);
        const collection = db.collection("blogs");

        // fetch blog by id
        const blogs = await collection.findOne({ _id: new ObjectId(id) });
        console.log(blogs);
        client.close();

        return NextResponse.json(blogs, { status: 200 });
    } catch (error) {
        console.log(error);
        return new Response({ error: "Failed to fetch blogs" }, { status: 500 });
    }
}


// get blog by blog id
// export async function GET(req) {
//     const { searchParams } = new URL(req.url);
//     const id = searchParams.get("id");
//
//     try {
//         await connectMongoDB();