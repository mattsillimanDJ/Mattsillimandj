import React, { useState } from 'react';

const videos = [
  {
    id: 'LDb85I0DZQs',
    title: 'Click Clack',
    category: 'Featured music video',
    imageSize: 'maxresdefault',
  },
  {
    id: 'Uc0Iq-z35e8',
    title: 'Under the Lights',
    category: 'Music video',
    imageSize: 'maxresdefault',
  },
];

const youtubeWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export function VideosSection() {
  const [playing, setPlaying] = useState<string | null>(null);
  const [featured, ...rest] = videos;

  function videoCard(video: (typeof videos)[number], hero = false) {
    return (
      <article className={`video-gallery__card${hero ? ' video-gallery__card--featured' : ''}`} key={video.id}>
        <div className="video-gallery__media">
          {playing === video.id ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
              title={`${video.title} music video`}
              allow="autoplay; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button type="button" onClick={() => setPlaying(video.id)} aria-label={`Play ${video.title}`}>
              <img
                src={`https://i.ytimg.com/vi/${video.id}/${video.imageSize}.jpg`}
                alt=""
                width="1280"
                height="720"
                loading="lazy"
                decoding="async"
                onError={(event) => {
                  if (!event.currentTarget.src.endsWith('/hqdefault.jpg')) {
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
          <a href={youtubeWatch(video.id)} target="_blank" rel="noreferrer" aria-label={`Watch ${video.title} on YouTube`}>
            Watch on YouTube <span aria-hidden="true">↗</span>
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
