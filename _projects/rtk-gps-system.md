---
title: RTK GPS system
published: true
order: 8
category: Sensors and positioning
label: Industrial training, Vega Innovations
summary: A GPS setup that aims for centimetre-level positions.
tools:
- Quectel GNSS
- NTRIP
- LTE
private: false
picture: /assets/images/rtk-gps-system/the-recorded-path-on-a-map.webp
picture_description: The recorded path on a map
picture_style: photo
card_text: A GPS setup that aims for centimetre-level positions.
card_tools: Quectel GNSS, NTRIP
card_picture: /assets/images/rtk-gps-system/rtk-gps-system.jpg
card_style: photo
card_focus: 50% 40%
featured: 0
sections:
- type: steps
  heading: How RTK improves GPS
  numbered: true
  items:
  - title: Base station
    text: A receiver that stays in one fixed place. It works out the error in the GPS signal.
  - title: Correction data
    text: The base sends this error over the internet, using a method called NTRIP.
  - title: Rover
    text: A moving receiver uses the corrections, so it knows its position far better than normal GPS.
- type: pictures
  heading: What I set up
  columns: '2'
  height: tall
  pictures:
  - picture: /assets/images/rtk-gps-system/rtk-gps-system.jpg
    caption: A GNSS module on its evaluation board
    description: A GNSS module on its evaluation board
    style: photo
  - picture: /assets/images/rtk-gps-system/the-active-gnss-antenna.webp
    caption: The active GNSS antenna
    description: The active GNSS antenna
    style: photo
    focus: 50% 40%
- type: steps
  heading: What I did
  numbered: true
  items:
  - title: Set up two receivers
    text: A Quectel LC29H module became the base, and a second GNSS module became the rover.
  - title: Connected them
    text: An EG25-G module gave the mobile network link. Emlid Caster passed the corrections on.
  - title: Fixed and checked
    text: I set the data speeds, solved connection problems and checked the rover’s path on a map.
- type: text
  heading: Result
---
