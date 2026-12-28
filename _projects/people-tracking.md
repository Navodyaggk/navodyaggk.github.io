---
title: Heatmap and people tracking
published: true
order: 9
category: Computer vision and AI
label: Industrial training, Vega Innovations
summary: A system that follows people in video and shows where they walk most.
tools:
- YOLOv8
- ByteTrack
- Supervision
private: false
picture: /assets/images/people-tracking/heatmap-in-a-supermarket-test-video.webp
picture_description: Heatmap in a supermarket test video
picture_style: photo
card_text: Follows people in video and shows where they walk most.
card_tools: YOLOv8, ByteTrack
card_style: photo
featured: 0
sections:
- type: picture_text
  heading: Why it is useful
  text: |-
    A shop can see which areas are busy. This helps to plan the layout or manage crowds.

    I tested it on a supermarket video, a crowd video and our own office. Faces in the supermarket picture are blurred for privacy.
  side: left
  picture: /assets/images/people-tracking/a-crowd-seen-from-above-with-a-box-around-each-p.webp
  description: A crowd seen from above, with a box around each person
  style: photo
- type: steps
  heading: How it works
  numbered: true
  items:
  - title: Detect
    text: YOLOv8 finds the people in each video frame.
  - title: Follow
    text: ByteTrack gives each person a number and follows them from frame to frame.
  - title: Map
    text: The tracks build a heatmap. Red areas are the busiest.
---
