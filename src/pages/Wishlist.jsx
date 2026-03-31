import { Heart, Star, Clock, Trash2, ShoppingCart, BookOpen } from 'lucide-react';

export default function Wishlist() {
  const wishlistItems = [{
    title: 'Advanced Neural Networks',
    author: 'Dr. Sarah Chen',
    price: '$49.99',
    rating: 4.9,
    reviews: 1205,
    icon: '🧠',
    color: 'from-violet-500 to-indigo-500'
  }, {
    title: 'Fullstack Next.js 14',
    author: 'Alex Rivers',
    price: '$34.99',
    rating: 4.8,
    reviews: 856,
    icon: '🚀',
    color: 'from-indigo-500 to-blue-500'
  }, {
    title: 'System Design Interview',
    author: 'Mike Johnson',
    price: '$59.99',
    rating: 4.9,
    reviews: 3201,
    icon: '🏛️',
    color: 'from-rose-500 to-pink-500'
  }];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">My Wishlist</h1>
            <p className="text-[var(--text-muted)]">You have {wishlistItems.length} courses saved for later.</p>
          </div>
          <button className="btn-secondary flex items-center gap-2 py-2 px-4">
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="card py-20 text-center">
            <Heart className="w-16 h-16 text-[var(--text-muted)] mx-auto mb-4 opacity-20" />
            <h2 className="text-xl font-bold text-white mb-2">Your wishlist is empty</h2>
            <p className="text-[var(--text-muted)] mb-6">Explore our catalog and find something to learn!</p>
            <button className="btn-primary">Browse Courses</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistItems.map((item, i) => (
              <div key={i} className="card-hover group relative overflow-hidden flex flex-col h-full">
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-10 -translate-y-1/2 translate-x-1/2 rounded-full blur-3xl`} />
                
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[var(--accent)] transition-colors">{item.title}</h3>
                <p className="text-xs text-[var(--text-muted)] mb-4">By {item.author}</p>
                
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className={`w-3.5 h-3.5 ${idx < 4 ? 'text-amber-400 fill-amber-400' : 'text-slate-600'}`} />
                  ))}
                  <span className="text-xs text-[var(--text-muted)] ml-1">({item.reviews})</span>
                </div>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-[var(--border)]">
                  <span className="text-xl font-bold text-white">{item.price}</span>
                  <div className="flex gap-2">
                    <button className="p-2 bg-[var(--hover-bg)] text-red-400 rounded-lg hover:bg-red-500/10 transition-colors" title="Remove">
                      <Heart className="w-4 h-4 fill-current" />
                    </button>
                    <button className="p-2 bg-[var(--accent)] text-white rounded-lg hover:scale-110 transition-transform shadow-lg" title="Enroll Now">
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
