import React from 'react';
import Photo from '../photo/photo';

const WeddingDayInfo = () =>
    <div className="container page">
        <h1>Wedding Day Info</h1>
        <div className="row">
            <div className="col-md-5 col-md-push-7">
                <Photo className="photo-frame side-photo" alt="Liana and Joseph" src="https://res.cloudinary.com/hfstexbmw/image/upload/v1499658612/joeandliana_DearStacey_Wedding_Photography_long_island0165_y7oh5o.jpg"/>
            </div>
            <div className="col-md-7 col-md-pull-5 text-body">
                <h3>When is the wedding?</h3>
                <ul>
                    <li>Saturday August 5, 2017 at 5:30pm</li>
                </ul>
                <h3>Where is the wedding?</h3>
                <ul>
                    <li>Willow Creek Golf and Country Club on Long Island</li>
                    <li>Address: 1 Clubhouse Drive, Mt. Sinai, New York, 11766</li>
                </ul>
                <h3>How should I suit up?</h3>
                <ul>
                    <li>The attire is black tie optional.</li>
                    <li>Gents -- if you have a tux, this is the time to dust off those satin lapels and figure out how to tie a bowtie. Clip on bowties are acceptable only in worse-case scenarios.</li>
                    <li>Ladies -- keep it fresh with a floorlength gown or a classy cocktail dress.</li>
                    <li>Weather permitting, the ceremony will be held outdoors.</li>
                </ul>
            </div>
        </div>
    </div>;

export default WeddingDayInfo;
