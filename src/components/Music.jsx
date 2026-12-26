import React from 'react';

const Music = () => {
   return (
      <div name="music" className="">
         <div className="flex justify-center items-center py-20">
            <div className="w-3/4 max-w-3xl md:w-3/5">
               <iframe
                  title="Night Riots on Spotify"
                  className="br-8"
                  src="https://open.spotify.com/embed/artist/67Dg546QfThu4PuanvFD8y?utm_source=generator&theme=0"
                  width="100%"
                  height="352"
                  frameBorder="0"
                  allowfullscreen=""
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"></iframe>
            </div>
         </div>
      </div>
   );
};

export default Music;
