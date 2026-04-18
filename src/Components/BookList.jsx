// src/Components/BookList.jsx
import { motion } from "framer-motion";

// ✅ images import from src/assets
import atomicHabits from "../assets/atomic habits.jpg";
import deepWork from "../assets/deep work.jpg";
import alchemist from "../assets/the-alchemist.jpg";
import thinkGrow from "../assets/think and grow.jpg";
import upscbook from "../assets/upsc book.jpg";
import bpscbook from "../assets/bpscbook.png";
import iitjee from "../assets/engi1.jpg";


const books = [
  {
    _id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    img: atomicHabits,
  },
  {
    _id: 2,
    title: "Deep Work",
    author: "Cal Newport",
    img: deepWork,
  },
  {
    _id: 3,
    title: "The Alchemist",
    author: "Paulo Coelho",
    img: alchemist,
  },
  {
    _id: 4,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    img: thinkGrow,
  },
  {
    _id: 5,
    title: "For Upsc",
    author: "all",
    img: upscbook,
  },
  {
    _id: 6,
    title: "For bpsc",
    author: "all",
    img: bpscbook,
  },
 {
 _id:7,
 title:"For jee",
 author:"all eng",
 img: iitjee,
 },
];

export default function BookList() {
  return (
    <div className="w-full py-16 bg-gray-50 dark:bg-[#0f0f0f]">
      <div className="max-w-6xl mx-auto px-5">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold text-center mb-10 
                     bg-gradient-to-r from-blue-500 to-purple-600 
                     bg-clip-text text-transparent"
        >
          📚 Popular Books
        </motion.h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {books.map((book) => (
            <motion.div
              key={book._id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="p-4 rounded-xl shadow-md hover:shadow-xl 
                         bg-white dark:bg-[#111] dark:border dark:border-gray-700 
                         transition-all cursor-pointer group"
            >
              <img
                src={book.img}
                alt={book.title}
                className="w-full h-48 object-cover rounded-lg 
                           group-hover:scale-105 duration-300"
              />
              <h3 className="mt-4 font-bold text-lg dark:text-white">
                {book.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {book.author}
              </p>
              <a
  href={`https://www.amazon.in/s?k=${encodeURIComponent(book.title)}`}
  target="_blank"
  rel="noopener noreferrer"
>
  <button
    className="mt-3 w-full py-2 rounded-lg 
               bg-gradient-to-r from-blue-500 to-purple-600 
               text-white font-semibold hover:opacity-90"
  >
    Read More
  </button>
</a>

            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
