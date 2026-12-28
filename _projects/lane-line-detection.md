---
title: Lane line detection
published: true
order: 7
category: Computer vision and AI
label: Industrial training, Vega Innovations
summary: A program that finds the lane lines in road video and draws them on every frame.
tools:
- Python
- OpenCV
- NumPy
private: false
picture: /assets/images/lane-line-detection/lane-line-detection-on-a-road-video.webp
picture_description: Lane line detection on a road video
picture_style: photo
card_text: Finds the lane lines in road video and draws them on every frame.
card_tools: Python, OpenCV
card_style: photo
card_focus: 50% 60%
featured: 0
sections:
- type: steps
  heading: Four steps for every frame
  numbered: true
  items:
  - title: Look at the road only
    text: A mask hides the sky and trees, where no lane lines appear.
  - title: Find the edges
    text: The frame turns grey, and Canny edge detection finds sharp changes in brightness.
  - title: Find straight lines
    text: The Hough transform finds the lines. I tuned it to keep long lines and drop short ones.
  - title: Draw them
    text: The lines are drawn in colour over the original video.
- type: text
  heading: What I learned
---
