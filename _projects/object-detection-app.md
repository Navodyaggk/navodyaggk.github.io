---
title: Live video and object detection app
published: true
order: 10
category: Computer vision and AI
label: Industrial training, Vega Innovations
summary: A desktop app that shows live video, finds objects in it with AI, and shows a live map beside it.
tools:
- Python
- Kivy
- OpenCV
- YOLO
private: false
picture: /assets/images/object-detection-app/the-app-live-video-beside-a-live-map.webp
picture_description: 'The app: live video beside a live map'
picture_style: photo
card_text: A desktop app with live video, AI object detection and a live map.
card_tools: Python, OpenCV, YOLO
card_style: photo
card_focus: 40% 72%
featured: 0
sections:
- type: steps
  heading: What each part does
  numbered: true
  items:
  - title: App window
    text: The window, buttons and layout. I compared several tools before I chose one.
  - title: OpenCV
    text: Reads the live video, one frame at a time.
  - title: YOLO
    text: An AI model that finds objects in each frame and marks them.
  - title: Multi-threading
    text: Runs video and detection in the background, so the app stays smooth.
- type: picture_text
  heading: One window, two views
  text: |-
    The left side shows the video with the detected objects. The right side shows the live map.

    I also tested Kivy for apps that must run on phones.
  side: left
  picture: /assets/images/object-detection-app/the-app-window-during-development-before-the-vid.webp
  description: The app window during development, before the video was added
  style: photo
- type: text
  heading: Result
---
