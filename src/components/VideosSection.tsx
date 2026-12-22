import React, { useState } from 'react';

type Video = {
  id: string;
  title: string;
  category: string;
} & ({ provider: 'youtube'; imageSize: string } | { provider: 'drive'; poster: string });

const videos: Video[] = [
  {
    id: 'LDb85I0DZQs',
    title: 'Click Clack',
    category: 'Featured music video',
    provider: 'youtube',
    imageSize: 'maxresdefault',
  },
  {
    id: 'Uc0Iq-z35e8',
    title: 'Under the Lights',
    category: 'Music video',
    provider: 'youtube',
    imageSize: 'maxresdefault',
  },
  {
    id: '13edzSGdwSwo7iHABNP8xEyZG3woNMbQ6',
    title: 'I Still Leave Room',
    category: 'Music video',
    provider: 'drive',
    poster: '/i-still-leave-room.jpg',
  },
];

const youtubeWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export function VideosSection() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [featured, ...rest] = videos;

  function videoCard(video: Video, hero = false) {
    const isYouTube = video.provider === 'youtube';
    const watchUrl = isYouTube
      ? youtubeWatch(video.id)
      : `https://drive.google.com/file/d/${video.id}/view`;
    const linkLabel = isYouTube ? 'Watch on YouTube' : 'Open video';
    const embed = isYouTube
      ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`
      : `https://drive.google.com/file/d/${video.id}/preview`;
    return (
      <article className={`video-gallery__card${hero ? ' video-gallery__card--featured' : ''}`} key={video.id}>
        <div className="video-gallery__media">
          {playing === video.id ? (
            <iframe
              src={embed}
              title={`${video.title} music video`}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button type="button" onClick={() => setPlaying(video.id)} aria-label={`Play ${video.title}`}>
              <img
                src={isYouTube ? `https://i.ytimg.com/vi/${video.id}/${video.imageSize}.jpg` : video.poster}
                alt=""
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  if (isYouTube && !event.currentTarget.src.endsWith('/hqdefault.jpg')) {
                    event.currentTarget.src = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
                  }
                }}
              />
              <span className="video-gallery__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 5.8v12.4L19.2 12 9 5.8Z" /></svg>
              </span>
            </button>
          )}
        </div>
        <div className="video-gallery__details">
          <div>
            <p className="video-gallery__eyebrow">{video.category}</p>
            <h3>{video.title}</h3>
          </div>
          <a href={watchUrl} target="_blank" rel="noreferrer" aria-label={`${linkLabel}: ${video.title}`}>
            {linkLabel} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    );
  }

  return (
    <section id="videos" aria-labelledby="videos-heading" className="video-gallery">
      <div className="video-gallery__wrap">
        <header className="video-gallery__header">
          <div>
            <p className="video-gallery__eyebrow">Matt Silliman DJ</p>
            <h2 id="videos-heading">Videos</h2>
            <p className="video-gallery__intro">Music videos and moments from the dance floor.</p>
          </div>
          <a className="video-gallery__channel" href="https://www.youtube.com/@mattsilliman_dj" target="_blank" rel="noreferrer">
            YouTube channel <span aria-hidden="true">↗</span>
          </a>
        </header>
        {videoCard(featured, true)}
        {rest.length > 0 && (
          <div className="video-gallery__library">
            <h3 className="video-gallery__eyebrow">More to watch</h3>
            <div className="video-gallery__grid">{rest.map((video) => videoCard(video))}</div>
          </div>
        )}
      </div>
    </section>
  );
}
