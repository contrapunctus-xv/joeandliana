import React from 'react';

// <img> that hides itself if the file fails to load, so a missing photo
// never shows as a broken-image icon.
const hideOnError = event => { event.target.style.display = 'none'; };

const Photo = props => <img onError={ hideOnError } { ...props }/>;

export default Photo;
