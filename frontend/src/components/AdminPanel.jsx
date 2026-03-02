import React, { useState, useEffect } from 'react';
import { fetchBlogs, createBlog, updateBlog, deleteBlog } from '../services/api';
import { Plus, Edit2, Trash2, X, Image as ImageIcon, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const AdminPanel = ({ user }) => {
    const [blogs, setBlogs] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const [currentBlog, setCurrentBlog] = useState({ title: '', content: '', image: '', author: 'Admin' });
    const [blogToDelete, setBlogToDelete] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadBlogs();
    }, []);

    const loadBlogs = async () => {
        const data = await fetchBlogs();
        setBlogs(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (currentBlog._id) {
                await updateBlog(currentBlog._id, currentBlog);
            } else {
                await createBlog(currentBlog);
            }
            setIsEditing(false);
            setCurrentBlog({ title: '', content: '', image: '', author: 'Admin' });
            loadBlogs();
        } catch (err) {
            alert('Failed to save blog');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (blog) => {
        setCurrentBlog(blog);
        setIsEditing(true);
    };

    const confirmDelete = (blog) => {
        setBlogToDelete(blog);
        setIsDeleting(true);
    };

    const handleDelete = async () => {
        if (!blogToDelete) return;
        setLoading(true);
        try {
            await deleteBlog(blogToDelete._id);
            setIsDeleting(false);
            setBlogToDelete(null);
            loadBlogs();
        } catch (err) {
            alert('Failed to delete blog');
        } finally {
            setLoading(false);
        }
    };

    if (user?.role !== 'admin') {
        return <div className="pt-32 text-center text-white">Access Denied</div>;
    }

    return (
        <main className="pt-24 pb-20 px-4 md:px-8 ml-0 md:ml-20 text-white">
            <div className="max-w-7xl mx-auto">
                <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-[Orbitron] font-black tracking-tight flex items-center gap-3">
                            <span className="text-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.5)]">👑</span>
                            CRAZYY BLOGS
                        </h1>
                        <p className="text-amber-400/60 text-xs font-bold tracking-widest uppercase mt-1">Admin Command Center</p>
                    </div>
                    <button
                        onClick={() => {
                            setCurrentBlog({ title: '', content: '', image: '', author: 'Admin' });
                            setIsEditing(true);
                        }}
                        className="w-full md:w-auto bg-amber-500 hover:bg-amber-400 text-black px-8 py-4 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(245,158,11,0.3)] transition-all active:scale-95"
                    >
                        <Plus className="w-5 h-5" />
                        Create New Blog
                    </button>
                </header>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {blogs.map(blog => (
                        <div key={blog._id} className="bg-surface/30 border border-white/5 rounded-3xl p-6 flex flex-col gap-4 backdrop-blur-sm overflow-hidden group hover:border-amber-500/30 transition-colors">
                            <div className="w-full aspect-video rounded-2xl overflow-hidden relative">
                                <img src={blog.image} alt="" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <h3 className="font-bold text-lg leading-tight line-clamp-2 uppercase tracking-wide break-words group-hover:text-amber-400 transition-colors">{blog.title}</h3>
                            <div className="flex gap-2 mt-auto pt-4">
                                <button
                                    onClick={() => handleEdit(blog)}
                                    className="flex-1 bg-white/5 hover:bg-white/10 p-3 rounded-xl flex items-center justify-center gap-2 transition-colors text-xs font-bold uppercase tracking-widest border border-white/5"
                                >
                                    <Edit2 className="w-4 h-4 text-amber-500" /> Edit
                                </button>
                                <button
                                    onClick={() => confirmDelete(blog)}
                                    className="bg-red-500/5 hover:bg-red-500/20 p-3 rounded-xl flex items-center justify-center transition-all border border-red-500/10 hover:border-red-500/40"
                                >
                                    <Trash2 className="w-4 h-4 text-red-500" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <AnimatePresence>
                    {/* Custom Delete Warning Modal */}
                    {isDeleting && (
                        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/90 backdrop-blur-sm"
                                onClick={() => setIsDeleting(false)}
                            />
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="relative bg-[#0a0a0a] border border-red-500/20 w-full max-w-md rounded-3xl md:rounded-[32px] p-6 md:p-8 shadow-2xl text-center"
                            >
                                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-500/20">
                                    <Trash2 className="w-10 h-10 text-red-500" />
                                </div>
                                <h2 className="text-2xl font-[Orbitron] font-black mb-2 uppercase tracking-tight">Delete Post?</h2>
                                <p className="text-muted text-sm mb-8 leading-relaxed">
                                    Are you sure you want to delete? This action is permanent and cannot be undone.
                                </p>
                                <div className="flex gap-4">
                                    <button
                                        onClick={() => setIsDeleting(false)}
                                        className="flex-1 bg-white/5 hover:bg-white/10 p-4 rounded-2xl font-bold uppercase tracking-widest text-xs transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleDelete}
                                        disabled={loading}
                                        className="flex-1 bg-red-500 hover:bg-red-400 p-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all flex items-center justify-center gap-2"
                                    >
                                        {loading ? 'Deleting...' : 'Delete Permanently'}
                                    </button>
                                </div>
                            </motion.div>
                        </div>
                    )}

                    {isEditing && (
                        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 bg-black/80 backdrop-blur-md"
                                onClick={() => setIsEditing(false)}
                            />
                            <motion.div
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.9, opacity: 0 }}
                                className="relative bg-background border border-border w-full max-w-2xl rounded-3xl md:rounded-[40px] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
                            >
                                <div className="p-6 md:p-8 border-b border-white/5 flex justify-between items-center bg-amber-500/5">
                                    <h2 className="text-lg md:text-xl font-[Orbitron] font-black text-amber-500 tracking-widest">
                                        {currentBlog._id ? 'EDIT POST' : 'NEW POST'}
                                    </h2>
                                    <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X className="w-6 h-6" /></button>
                                </div>
                                <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6 overflow-y-auto">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-amber-500 tracking-[3px] uppercase">Title</label>
                                        <input
                                            required
                                            className="w-full bg-surface border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-all"
                                            value={currentBlog.title}
                                            onChange={e => setCurrentBlog({ ...currentBlog, title: e.target.value })}
                                            placeholder="Enter interesting title..."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-amber-500 tracking-[3px] uppercase">Image URL</label>
                                        <input
                                            required
                                            className="w-full bg-surface border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-all"
                                            value={currentBlog.image}
                                            onChange={e => setCurrentBlog({ ...currentBlog, image: e.target.value })}
                                            placeholder="https://images.unsplash.com/..."
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-amber-500 tracking-[3px] uppercase">Content</label>
                                        <textarea
                                            required
                                            rows={8}
                                            className="w-full bg-surface border border-white/5 rounded-2xl p-4 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none resize-none transition-all"
                                            value={currentBlog.content}
                                            onChange={e => setCurrentBlog({ ...currentBlog, content: e.target.value })}
                                            placeholder="Write your blog content here..."
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full bg-amber-500 hover:bg-amber-400 text-black p-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98]"
                                    >
                                        {loading ? 'Transmitting...' : <><Save className="w-5 h-5" /> Save Post</>}
                                    </button>
                                </form>
                            </motion.div>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </main>
    );
};

export default AdminPanel;
