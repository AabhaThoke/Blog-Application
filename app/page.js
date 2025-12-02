import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import React from 'react';
import { getAllPosts } from "@/lib/blog";
export default function Home() {
  const posts = getAllPosts();
  return (
    <main className="flex-1 xl:pt-[5.5rem] bg-gray-50 dark:bg-gray-900">
      <section className="container px-4 py-10 mx-auto lg:h-128 lg:space-x-8 lg:flex lg:items-center">
        <div className="w-full text-center lg:text-left lg:w-1/2 lg:-mt-8">
         <h1 className="text-3xl leading-snug text-gray-800 dark:text-gray-200 md:text-4xl">
            Discover the <span className="font-semibold">ultimate guide</span> to <br className="hidden lg:block" /> crafting stunning <span className="font-semibold underline decoration-primary">blog posts</span>
          </h1>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
            Explore insightful tips and tricks to <br className="hidden lg:block" /> elevate your blogging experience and engage your audience effectively!
          </p>
          <div className="mt-6 bg-transparent border rounded-lg dark:border-gray-700 lg:w-2/3 focus-within:border-primary focus-within:ring focus-within:ring-primary dark:focus-within:border-primary focus-within:ring-opacity-20">
            <form action="https://www.creative-tim.com/twcomponents/search" className="flex flex-wrap justify-between md:flex-row">
              <input type="search" name="query" placeholder="Search Components" required className="flex-1 h-10 px-4 m-1 text-gray-700 placeholder-gray-400 bg-transparent border-none appearance-none lg:h-12 dark:text-gray-200 focus:outline-none focus:placeholder-transparent focus:ring-0" />
              <button type="submit" className="flex items-center justify-center w-full p-2 m-1 text-white transition-colors duration-300 transform rounded-lg lg:w-12 lg:h-12 lg:p-0 bg-primary hover:bg-primary/70 focus:outline-none focus:bg-primary/70">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>
            </form>
          </div>
        </div>
        <div className="w-full mt-4 lg:mt-0 lg:w-1/2">
          <img src="https://www.creative-tim.com/twcomponents/svg/website-designer-bro-purple.svg" alt="tailwind css components" className="w-full h-full max-w-md mx-auto" />
        </div>
      </section>
      <section className="container px-4 pt-4 pb-10 mx-auto">
      <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">Latest Blog Posts</h3>
      <p className="mt-4 text-gray-500 dark:text-gray-400">
        Explore our latest articles and insights on home improvement, decor tips, and lifestyle trends.
      </p>

      <div className="grid gap-8 mt-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <div key={post.slug} className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <Image
              src={post.image}
              alt={post.title}
              width={500}
              height={300}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-200">{post.title}</h4>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{post.excerpt}</p>
              <Link
                href={`${post.slug}`}
                className="inline-block mt-4 text-blue-500 hover:underline"
              >
                Read More →
              </Link> 
            </div>
          </div>
        ))}
      </div>
    </section>
  

<section className="py-16 bg-gray-100 dark:bg-gray-800">
    <div className="container mx-auto text-center">
        <h2 className="text-3xl font-semibold text-gray-800 dark:text-gray-200">Choose Your Plan</h2>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Select the plan that fits your needs</p>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Basic Plan */}
            <div className="flex flex-col p-6 bg-white rounded-lg shadow-lg transition-transform transform hover:scale-105 dark:bg-gray-700 dark:border-gray-600">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Basic</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">$10/month</p>
                <ul className="mt-4 space-y-2 text-left ">
                    <li className="text-black dark:text-gray-300">✔ 1 Blog Post per Month</li>
                    <li className="text-black dark:text-gray-300">✔ Basic SEO Optimization</li>
                    <li className="text-black dark:text-gray-300">✔ 500 Words per Post</li>
                </ul>
                <div className="mt-auto">
                    <button className="w-full px-4 py-2 text-white bg-blue-700 rounded hover:bg-blue-800">Choose Plan</button>
                </div>
            </div>

            {/* Standard Plan */}
            <div className="flex flex-col p-6 bg-white rounded-lg shadow-lg transition-transform transform hover:scale-105 border-2 border-blue-600 dark:bg-gray-700 dark:border-blue-900">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Standard</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">$20/month</p>
                <span className="inline-block px-2 py-1 text-sm font-semibold text-white bg-blue-600 rounded-full">Bestseller</span>
                <ul className="mt-4 space-y-2 text-left ">
                    <li className="text-black dark:text-gray-300">✔ 3 Blog Posts per Month</li>
                    <li className="text-black dark:text-gray-300">✔ Advanced SEO Optimization</li>
                    <li className="text-black dark:text-gray-300">✔ 1000 Words per Post</li>
                    <li className="text-black dark:text-gray-300">✔ Social Media Promotion</li>
                </ul>
                <div className="mt-auto">
                    <button className="w-full px-4 py-2 text-white bg-blue-700 rounded hover:bg-blue-800">Choose Plan</button>
                </div>
            </div>

            {/* Premium Plan */}
            <div className="flex flex-col p-6 bg-white rounded-lg shadow-lg transition-transform transform hover:scale-105 dark:bg-gray-700 dark:border-gray-600">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">Premium</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-300">$30/month</p>
                <ul className="mt-4 space-y-2 text-left">
                    <li className="text-black dark:text-gray-300">✔ 5 Blog Posts per Month</li>
                    <li className="text-black dark:text-gray-300">✔ Comprehensive SEO Optimization</li>
                    <li className="text-black dark:text-gray-300">✔ 1500 Words per Post</li>
                    <li className="text-black dark:text-gray-300">✔ Social Media Promotion</li>
                    <li className="text-black dark:text-gray-300">✔ Monthly Performance Report</li>
                </ul>
                <div className="mt-auto">
                    <button className="w-full px-4 py-2 text-white bg-blue-700 rounded hover:bg-blue-800">Choose Plan</button>
                </div>
            </div>
        </div>
    </div>
</section>

      <footer className="py-4 bg-gray-200 dark:bg-gray-800">
        <div className="container mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400">© 2023 Your Company. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
};