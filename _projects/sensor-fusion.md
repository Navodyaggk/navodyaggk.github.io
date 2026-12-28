---
title: Sensor fusion
published: true
order: 1
category: Sensors and positioning
label: Industrial training, Vega Innovations
summary: A camera, a 2D LiDAR and a radar working together on a small RC car.
tools:
- Python
- OpenCV
- Kalman filter
private: false
picture: /assets/images/sensor-fusion/rc-car-with-a-camera-and-distance-sensors.webp
picture_description: RC car with a camera and distance sensors
picture_style: cutout
card_text: A camera, a LiDAR and a radar work together on one small RC car.
card_tools: Python, OpenCV, Kalman filter
card_style: cutout
featured: 4
sections:
- type: steps
  heading: Why use three sensors?
  text: Each sensor knows something that the others do not.
  numbered: true
  items:
  - title: Camera
    text: Shows what an object is, for example a person.
  - title: 2D LiDAR
    text: Measures how far away it is, with laser light.
  - title: Radar
    text: Adds distance and speed, with radio waves.
- type: picture_text
  heading: The final view
  text: |-
    Each detected person has a green box. The text above it shows the distance and the angle from the sensors.

    Faces are blurred for privacy.
  side: left
  picture: /assets/images/sensor-fusion/live-view-three-people-each-with-a-distance-and.webp
  description: 'Live view: three people, each with a distance and an angle'
  style: photo
- type: pictures
  heading: First, make the sensors agree
  columns: '2'
  height: tall
  pictures:
  - picture: /assets/images/sensor-fusion/a-checkerboard-pattern-corrects-the-camera-s-vie.webp
    caption: A checkerboard pattern corrects the camera’s view
    description: A checkerboard pattern corrects the camera’s view
    style: photo
  - picture: /assets/images/sensor-fusion/a-printed-marker-checks-the-measured-distance.webp
    caption: A printed marker checks the measured distance
    description: A printed marker checks the measured distance
    style: photo
    focus: 50% 40%
- type: steps
  heading: How it works
  numbered: true
  items:
  - title: Calibrate
    text: I set all sensors to one shared coordinate system.
  - title: Match by time
    text: I paired readings that were taken at the same moment.
  - title: Clean and project
    text: I filtered out noise and drew the distance points on the camera image.
  - title: Track
    text: A Kalman filter predicts where each object goes next, then corrects itself.
---
