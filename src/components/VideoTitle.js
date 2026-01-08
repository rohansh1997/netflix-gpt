const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute w-screen aspect-video pt-[15%] px-24 flex flex-col gap-10 text-white bg-gradient-to-r from-black">
      <h1 className="font-bold text-6xl">{title}</h1>
      <p className="text-lg w-1/4">{overview}</p>
      <div className="flex gap-3">
        <button className="bg-white rounded-lg px-12 py-3 text-black text-xl hover:bg-opacity-80">
          ▶️ Play
        </button>
        <button className="bg-gray-500 rounded-lg px-12 py-3 text-white text-xl bg-opacity-50 hover:bg-opacity-80">
          More info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
