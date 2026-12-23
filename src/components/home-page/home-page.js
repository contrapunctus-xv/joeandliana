import React from 'react';
import Photo from '../photo/photo';

/**
 * Renders HomePage Component
 * @return {ReactElement} Hello World HTML
 */
const HomePage = () =>
    <div className="container page" id="homepage">
        <div>
            <h1>Liana & Joseph</h1>
        </div>
        <Photo className="photo-frame iceland-photo" alt="Liana and Joseph" src="https://res.cloudinary.com/hfstexbmw/image/upload/v1499658614/joeandliana_DearStacey_Wedding_Photography_long_island0068_bbxyfb.jpg"/>
    </div>;

export default HomePage;
