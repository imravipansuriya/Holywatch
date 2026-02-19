"use client";

import ProfileSidebar from "../../../component/ProfileSidebar";

const movies = [
  {
    title: "Crimson Chars",
    image: "https://picsum.photos/300/400?random=1",
    type: "Movie",
  },
  {
    title: "Crimson Chars",
    image: "https://picsum.photos/300/400?random=2",
    type: "Series",
  },
  {
    title: "Crimson Chars",
    image: "https://picsum.photos/300/400?random=3",
    type: "Podcast",
  },
  {
    title: "Crimson Chars",
    image: "https://picsum.photos/300/400?random=4",
    type: "Movie",
  },
];

export default function WatchlistPage() {
  return (
    <div className="flex bg-black min-h-screen text-white">
      <ProfileSidebar />

      <div className="flex-1 p-10">
        <h1 className="text-2xl font-semibold mb-8">Watchlist</h1>

        <div className="grid grid-cols-4 gap-8">
          {movies.map((movie, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="rounded-xl overflow-hidden">
                <img
                  src={movie.image}
                  alt={movie.title}
                  className="w-full h-[260px] object-cover rounded-xl group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="mt-3">
                <p className="font-medium">{movie.title}</p>
                <p className="text-sm text-gray-400">{movie.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
