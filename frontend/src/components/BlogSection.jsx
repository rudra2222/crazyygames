import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchBlogs } from '../services/api';
import { motion } from 'framer-motion';

const BlogSection = () => {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        const getBlogs = async () => {
            const data = await fetchBlogs();
            setBlogs(data.slice(0, 3)); // Show top 3 in footer
        };
        getBlogs();
    }, []);

    if (blogs.length === 0) return null;

    return (
        <div className="flex flex-col gap-6">
            <h3 className="text-white font-[Orbitron] font-bold text-sm tracking-widest uppercase flex items-center gap-2">
                <span className="w-2 h-2 bg-blue rounded-full animate-pulse" />
                Latest News & Blogs
            </h3>
            <div className="space-y-4">
                {blogs.map((blog) => (
                    <Link
                        key={blog._id}
                        to={`/blog/${blog._id}`}
                        className="group flex gap-4 items-center p-2 rounded-xl hover:bg-white/5 transition-all"
                    >
                        {/* if you want impage then */}

                        {/* <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-border"> */}
                        {/* <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            /> */}
                        {/* </div> */}

                        <div className="flex flex-col gap-1 overflow-hidden min-w-0 flex-1 text-left">
                            <h4 className="text-white font-bold text-sm line-clamp-2 group-hover:text-blue transition-colors break-all">
                                {blog.title}
                            </h4>
                            <span className="text-muted text-[10px] uppercase font-bold tracking-tighter">
                                {new Date(blog.date).toLocaleDateString()}
                            </span>
                        </div>
                    </Link>
                ))}
            </div>
            <Link
                to="/blogs"
                className="text-blue text-[10px] font-black uppercase tracking-[2px] mt-2 hover:translate-x-1 transition-transform inline-flex items-center gap-2"
            >
                View All Blogs →
            </Link>
        </div>
    );
};

export default BlogSection;
