import React from 'react';
import Photo from '../photo/photo';

const ContactUs = () =>
    <div className="container page" id="contactus">
        <div>
            <h1>Contact Us</h1>
            <div className="row contact-row">
                <div className="col-xs-12 col-sm-6">
                    <Photo className="photo-frame side-photo" alt="Liana and Joseph" src="https://res.cloudinary.com/hfstexbmw/image/upload/v1499658615/joeandliana_DearStacey_Wedding_Photography_long_island0027_f8emaa.jpg"/>
                </div>
                <div className="col-xs-12 col-sm-6 text-body email-link">
                    <a href="mailto:liana.and.joseph@gmail.com"><span className="fa fa-envelope-o fa-fw" aria-hidden="true"></span> Click Here To Email Us!</a>
                </div>
            </div>
        </div>
    </div>;

export default ContactUs;
