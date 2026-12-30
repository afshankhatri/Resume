import { useRef } from 'react';
import { useVideoAutoplay } from '../hooks/useVideoAutoplay';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  colSpan: 1 | 2;
  rowSpan: 1 | 2;
  aspectRatio?: string;
}

const mediaItems: MediaItem[] = [
  {
    id: '1',
    type: 'image',
    url: `${import.meta.env.BASE_URL}images/afshanCaricature.png`,
    colSpan: 1,
    rowSpan: 1,
    aspectRatio: '1/1'
  },
  {
    id: '2',
    type: 'image',
    url: 'https://media.licdn.com/dms/image/v2/D4D22AQECACf_kgfOXQ/feedshare-shrink_1280/feedshare-shrink_1280/0/1703861220603?e=1766620800&v=beta&t=XsnqQZQMGXxsi8CFZbvkcnuhGItYXasr7OCocG9jjkY',
    colSpan: 2,
    rowSpan: 1,
    aspectRatio: '2/1'
  },
  {
    id: '3',
    type: 'image',
    url: 'https://media.licdn.com/dms/image/v2/D4D22AQGfrOI8QdT25Q/feedshare-shrink_1280/feedshare-shrink_1280/0/1703861227064?e=1766620800&v=beta&t=iaIvJRppNUQiHzI5oqYdtsvC31JbOXuQHpAXmPev8gw',
    colSpan: 1,
    rowSpan: 2,
    aspectRatio: '1/2'
  },
  {
    id: '4',
    type: 'image',
    url: `${import.meta.env.BASE_URL}images/einstine.png`,
    colSpan: 1,
    rowSpan: 1,
    aspectRatio: '1/1'
  },
  {
    id: '5',
    type: 'image',
    url: 'https://media.licdn.com/dms/image/v2/D4D22AQGyi1aOcSXCFA/feedshare-shrink_2048_1536/feedshare-shrink_2048_1536/0/1703861223362?e=1766620800&v=beta&t=pPFgE3-_-63UYq4lLw8FeAgFgnVS_wutw3xRPDVFZ5g',
    colSpan: 2,
    rowSpan: 1,
    aspectRatio: '2/1'
  },
  {
    id: '6',
    type: 'image',
    url: 'https://media.licdn.com/dms/image/v2/D4D22AQFzTPRuCsdcdw/feedshare-shrink_1280/feedshare-shrink_1280/0/1703863852425?e=1766620800&v=beta&t=DbAxB9xnH9OSVcJcSdUIbBapc00RtsWTJX8rKeh3fFE',
    colSpan: 1,
    rowSpan: 1,
    aspectRatio: '1/1'
  },
  {
    id: '7',
    type: 'image',
    url: `${import.meta.env.BASE_URL}images/oracleaward.jpg`,
    colSpan: 1,
    rowSpan: 1,
    aspectRatio: '1/1'
  },
  {
    id: '8',
    type: 'image',
    url: `${import.meta.env.BASE_URL}images/afshanAward.jpg`,
    colSpan: 1,
    rowSpan: 2,
    aspectRatio: '1/2'
  },
  {
    id: '9',
    type: 'image',
    url: `${import.meta.env.BASE_URL}images/afshanCaricatureful.png`,
    colSpan: 1,
    rowSpan: 1,
    aspectRatio: '1/1'
  },
  {
    id: '10',
    type: 'image',
    url: 'https://media.licdn.com/dms/image/v2/D4D22AQG4eD2OlDr7Xg/feedshare-shrink_1280/feedshare-shrink_1280/0/1703861227678?e=1766620800&v=beta&t=N5DKAmGAcQoiO7qxRYDIJSeoICtHrD95xuoCYDO9JKo',
    colSpan: 1,
    rowSpan: 1,
    aspectRatio: '1/1'
  }
  // { 
  //   id: '11',
  //   type: 'video',
  //   url: '/videos/clgVid.mp4',
  //   colSpan: 1,
  //   rowSpan: 2,
  //   aspectRatio: '1/2'
  // }
];

function MasonryImage({ item }: { item: MediaItem }) {
  const imgRef = useRef<HTMLImageElement>(null);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
      style={{
        gridColumn: `span ${item.colSpan}`,
        gridRow: `span ${item.rowSpan}`,
        aspectRatio: item.aspectRatio
      }}
    >
      <img
        ref={imgRef}
        src={item.url}
        alt="Achievement showcase"
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

function MasonryVideo({ item }: { item: MediaItem }) {
  const videoRef = useVideoAutoplay(item.id);

  return (
    <div
      className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
      style={{
        gridColumn: `span ${item.colSpan}`,
        gridRow: `span ${item.rowSpan}`,
        aspectRatio: item.aspectRatio
      }}
    >
      <video
        ref={videoRef}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        muted
        loop
        playsInline
      >
        <source src={item.url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

export default function WallOfFame() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-20">
      <div className="w-full px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Explore
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Visual journey through milestones and achievements
            </p>
          </div>

          <div
            className="grid gap-4 auto-rows-[200px] md:gap-4 md:auto-rows-[280px] lg:gap-6 lg:auto-rows-[320px]"
            style={{
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gridAutoFlow: 'dense'
            }}
          >
            {mediaItems.map((item) =>
              item.type === 'image' ? (
                <MasonryImage key={item.id} item={item} />
              ) : (
                <MasonryVideo key={item.id} item={item} />
              )
            )}
          </div>

          <div className="mt-20 max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Journey of Excellence</h2>
              <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
                Each moment captured here represents dedication, innovation, and the pursuit of creating meaningful impact through technology and continuous learning.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          [style*="grid-template-columns"] {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          [style*="grid-template-columns"] {
            grid-template-columns: repeat(3, 1fr) !important;
          }
        }

        @media (min-width: 1025px) {
          [style*="grid-template-columns"] {
            grid-template-columns: repeat(4, 1fr) !important;
          }
        }
      `}</style>
    </div>
  );
}
