// "use client";

import React from 'react';
// import Image from 'next/image';
// import { motion } from 'framer-motion';

// const About = () => {
//     const [bgColor, setBgColor] = useState('bg-gray-100'); // Default background color

//     const changeBackgroundColor = () => {
//         setBgColor(bgColor === 'bg-gray-100' ? 'bg-blue-100' : 'bg-gray-100');
//     };

//     return (
//         <div className={`p-8 ${bgColor}`}>
//             <button 
//                 onClick={changeBackgroundColor} 
//                 className="mb-4 p-2 bg-blue-500 text-white rounded"
//             >
//                 Change Background Color
//             </button>
//             <section className="text-center mb-8">
//                 <h1 className="text-3xl font-bold mb-4">About Our Blog</h1>
//                 <p className="text-lg">
//                     Welcome to our programming blog where we share insights, tutorials, and resources to help you become a better developer.
//                 </p>
//             </section>

//             <section className="text-center mb-8">
//                 <h2 className="text-2xl font-semibold mb-6">Our Projects</h2>
//                 <div className="flex justify-center gap-4">
//                     <motion.div
//                         className="bg-white rounded-lg shadow-md overflow-hidden w-72 p-4"
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.5 }}
//                     >
//                         <Image
//                             src="/path/to/image1.jpg" // Replace with your image path
//                             alt="Project 1"
//                             width={300}
//                             height={200}
//                             className="rounded-lg"
//                         />
//                         <h3 className="text-xl font-semibold mt-2">Project 1</h3>
//                         <p className="text-gray-500">
//                             A brief description of project 1.
//                         </p>
//                     </motion.div>

//                     <motion.div
//                         className="bg-white rounded-lg shadow-md overflow-hidden w-72 p-4"
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.5 }}
//                     >
//                         <Image
//                             src="/path/to/image2.jpg" // Replace with your image path
//                             alt="Project 2"
//                             width={300}
//                             height={200}
//                             className="rounded-lg"
//                         />
//                         <h3 className="text-xl font-semibold mt-2">Project 2</h3>
//                         <p className="text-gray-500">
//                             A brief description of project 2.
//                         </p>
//                     </motion.div>

//                     <motion.div
//                         className="bg-white rounded-lg shadow-md overflow-hidden w-72 p-4"
//                         initial={{ opacity: 0, y: 20 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         transition={{ duration: 0.5 }}
//                     >
//                         <Image
//                             src="/path/to/image3.jpg" // Replace with your image path
//                             alt="Project 3"
//                             width={300}
//                             height={200}
//                             className="rounded-lg"
//                         />
//                         <h3 className="text-xl font-semibold mt-2">Project 3</h3>
//                         <p className="text-gray-500">
//                             A brief description of project 3.
//                         </p>
//                     </motion.div>
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default About;



// // import React from 'react'

// // const page = () => {
// //   return (
// //     <div>About</div>
// //   )
// // }

// // export default page

// // pages/about.js


// "use client";

// import React from 'react';
// import Image from 'next/image';
// import { motion } from 'framer-motion';

// const About = () => {
//     return (
//         <div className="p-8">
//             <section className="text-center mb-20">
//                 <h1 className="text-3xl font-bold mb-4">About Our Blog</h1>
//                 <p className="text-lg">
//                     Welcome to our programming blog where we share insights, tutorials, and resources to help you become a better developer.
//                 </p>
//             </section>

//             <section className="text-center mb-5">
//                 <h2 className="text-2xl font-semibold mb-6">Our Projects</h2>
//                 <div className="flex justify-center gap-4">
//                     {Array.from({ length: 3 }).map((_, index) => (
//                         <motion.div
//                             key={index}
//                             className="rounded-lg shadow-md overflow-hidden w-72 p-4"
//                             initial={{ opacity: 0, y: 20 }}
//                             animate={{ opacity: 1, y: 0 }}
//                             transition={{ duration: 0.5, delay: index * 0.2 }}
//                         >
//                             <Image
//                                 src={`/public/${index + 1}.jpg`} // Replace with your image paths
//                                 alt={`Project ${index + 1}`}
//                                 width={300}
//                                 height={200}
//                                 className="rounded-lg"
//                             />
//                             <h3 className="text-xl font-semibold mt-2">Project {index + 1}</h3>
//                             <p className="">
//                                 A brief description of project {index + 1}.
//                             </p>
//                         </motion.div>
//                     ))}
//                 </div>
//             </section>
//         </div>
//     );
// };

// export default About;

const About = () => {
    return (
        <div className="max-w-2xl mx-auto mt-5 p-8 font-sans shadow-lg dark:border-2 ">
            <h1 className="text-3xl font-bold ">About Us</h1>
            <p className="mt-4">
                Welcome to our website! We are dedicated to providing the best service possible.
                Our team is passionate about what we do and we strive to exceed your expectations.
                In this blog, we aim to share our insights and experiences in the tech industry, 
                covering a range of topics from software development to emerging technologies.
            </p>
            <h2 className="mt-6 text-2xl font-semibold ">Our Mission</h2>
            <p className="mt-2 ">
                Our mission is to deliver high-quality products and services that meet the needs of our customers.
                We believe in the power of knowledge sharing and aim to empower our readers with valuable information 
                that can help them navigate the ever-evolving tech landscape.
            </p>
            <h2 className="mt-6 text-2xl font-semibold">Our Team</h2>
            <p className="mt-2 ">
                We have a diverse team of professionals who are experts in their respective fields.
                Each member brings a unique perspective and skill set, allowing us to tackle complex challenges 
                and provide comprehensive solutions. Together, we are committed to continuous learning and growth, 
                and we look forward to sharing our journey with you through our blog.
            </p>
        </div>
    );
};

export default About;