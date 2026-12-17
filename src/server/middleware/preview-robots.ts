import { defineEventHandler, getRequestURL, setResponseHeader } from 'h3';

// Static Assets handles its own responses through public/_headers.
const previewHost = /^(?:[^.]+-)?estetica-pm-pre\.[^.]+\.workers\.dev$/;

export default defineEventHandler((event) => {
  if (previewHost.test(getRequestURL(event).hostname)) {
    setResponseHeader(event, 'X-Robots-Tag', 'noindex');
  }
});
