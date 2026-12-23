import React from 'react';
import Photo from '../photo/photo';

const FAQ = () =>
    <div className="container page">
        <h1>FAQ</h1>
        <div className="row">
            <div className="col-md-5 col-md-push-7">
                <Photo className="photo-frame side-photo" alt="Liana and Joseph" src="https://res.cloudinary.com/hfstexbmw/image/upload/v1499661478/joeandliana_DearStacey_Wedding_Photography_long_island0030_epq8d4.jpg"/>
            </div>
            <div className="col-md-7 col-md-pull-5 text-body">
                <h3>Where are we registered?</h3>
                <ul>
                    <li>Check out our Zola registry <a href="https://www.zola.com/registry/lianaandjoseph">here</a></li>
                </ul>
                <h3>When is the wedding?</h3>
                <ul>
                    <li>Saturday August 5, 2017 at 5:30pm</li>
                </ul>
                <h3>Where is the wedding?</h3>
                <ul>
                    <li>Willow Creek Golf and Country Club on Long Island</li>
                    <li>Address: 1 Clubhouse Drive, Mt. Sinai, New York, 11766</li>
                </ul>
                <p className="faq-email"><a href="mailto:liana.and.joseph@gmail.com">Email Us</a> with questions at <strong>liana.and.joseph@gmail.com</strong></p>
            </div>
        </div>
    </div>;

export default FAQ;
