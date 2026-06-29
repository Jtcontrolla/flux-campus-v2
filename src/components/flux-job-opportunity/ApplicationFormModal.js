// Flux Job Application Form
import { motion, AnimatePresence } from "framer-motion";

export function ApplicationForm({ selectedJob, setSelectedJob }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedJob(null)}
                className="absolute inset-0 bg-slate-900/40 backdrop-blur-xs"
            />
            {/* Slide-Up Interactive Modal Frame */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
                className="bg-white rounded-[26px] p-8 w-full max-w-md shadow-2xl relative z-10 text-left border border-slate-100"
            >
                <h3 className="text-2xl font-bold text-slate-900 mb-1">Apply for Position</h3>
                <p className="text-sm font-bold bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent mb-6">
                    {selectedJob.title} • {selectedJob.type}
                </p>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        setSelectedJob(null);
                        alert('Application submitted successfully!');
                    }}
                    className="space-y-4"
                >
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
                        <input type="text" required className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 text-sm font-medium text-slate-800 bg-slate-50/50" placeholder="John Doe" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Email Address</label>
                        <input type="email" required className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 text-sm font-medium text-slate-800 bg-slate-50/50" placeholder="johndoe@example.com" />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">Portfolio or GitHub Link</label>
                        <input type="url" required className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:border-purple-500 text-sm font-medium text-slate-800 bg-slate-50/50" placeholder="https://github.com/..." />
                    </div>
                    <div className="pt-4 flex gap-3 justify-end">
                        <button
                            type="button"
                            onClick={() => setSelectedJob(null)}
                            className="px-5 py-2.5 border border-slate-200 rounded-full text-sm font-bold text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-6 py-2.5 bg-gradient-to-r from-[#3B82F6] via-[#8B5CF6] to-[#EC4899] text-white text-sm font-bold rounded-full cursor-pointer transition-all duration-200 hover:brightness-110 active:scale-95"
                        >
                            Submit Application
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    )
}