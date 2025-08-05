interface YouTubePlayerProps {
  videoId: string;
  title: string;
  className?: string;
}

export default function YouTubePlayer({ videoId, title, className = "" }: YouTubePlayerProps) {
  return (
    <div className={`bg-black rounded-lg overflow-hidden ${className}`}>
      <div className="aspect-video">
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
    </div>
  );
}
