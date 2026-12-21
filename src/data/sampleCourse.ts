import type { CoursePackage } from '../types';
import { createCoursePage } from '../engine/imscc';

export function buildSampleCourse(): CoursePackage {
  const homeHtml = `
<div style="font-family: Arial, sans-serif; color: #334155;">
  <p style="font-size: 26px; font-weight: bold; color: #0f172a;">Riverbend Community Clinic</p>
  <p style="color: #94a3b8;">Serving families and seniors with accessible primary care since 2012.</p>
  <img src="clinic-hero.jpg" />
  <p style="font-size: 20px; font-weight: bold; color: #0f172a;">Our Services</p>
  <p>We offer same-day appointments, preventive screenings, and telehealth visits. <a href="/services.html" target="_blank">Click here</a> for hours and insurance details.</p>
  <p style="font-size: 10px; color: #94a3b8;">Se habla español. Walk-ins welcome Monday–Friday.</p>
</div>
  `.trim();

  const servicesHtml = `
<!doctype html>
<html>
<head><title>Untitled</title></head>
<body>
  <h1>Clinic Hours &amp; Locations</h1>
  <img src="map.png" alt="screenshot-map.png" />
  <table>
    <tr><td>Location</td><td>Weekday Hours</td><td>Phone</td></tr>
    <tr><td>Downtown</td><td>8:00 AM – 6:00 PM</td><td>(555) 014-2200</td></tr>
    <tr><td>Westside</td><td>9:00 AM – 5:00 PM</td><td>(555) 014-2299</td></tr>
  </table>
  <p>To download our new patient packet, <a href="https://example.org/forms/new-patient.pdf">read more</a>.</p>
</body>
</html>
  `.trim();

  const contactHtml = `
<div>
  <h1>Contact &amp; Appointment Request</h1>
  <form>
    <p>Full Name: <input type="text" placeholder="Jane Doe" /></p>
    <p>Email Address: <input type="email" placeholder="jane@example.com" /></p>
    <button type="submit"></button>
  </form>
  <iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ"></iframe>
</div>
  `.trim();

  return {
    name: 'Sample Website: Riverbend Clinic',
    sourceType: 'sample',
    originalFileName: 'riverbend-clinic-site.zip',
    courseContext: {
      subject: 'Community Healthcare Website',
      level: 'General Public',
    },
    pages: [
      createCoursePage('index.html', homeHtml, 'Home Page'),
      createCoursePage('services.html', servicesHtml, 'Services & Hours'),
      createCoursePage('contact.html', contactHtml, 'Contact Form'),
    ],
  };
}
