---
title: Number plate training data
published: true
order: 11
category: Computer vision and AI
label: Industrial training, Vega Innovations
summary: Labelled pictures that teach an AI model to find and read vehicle number plates.
tools:
- Roboflow
- Python
private: false
picture: /assets/images/number-plate-data/drawing-a-box-around-a-number-plate.webp
picture_description: Drawing a box around a number plate
picture_style: photo
picture_focus: 78% 50%
card_text: Labelled pictures that teach an AI model to find number plates.
card_tools: Roboflow, Python
card_style: photo
card_focus: 74% 50%
featured: 0
sections:
- type: numbers
  items:
  - number: 2,000+
    label: pictures labelled by hand
  - number: 70 / 20 / 10
    label: 'percent split: training, validation and test'
  - number: '1'
    label: dataset, ready to train the model
- type: picture_text
  heading: What I did
  text: |-
    I drew a box around the number plate in each picture, using Roboflow. The plate shown at the top is blurred for privacy.

    I split the pictures into three sets. One teaches the model, one tunes it and one tests it.

    I also changed the Python code, so it can take video files as input.
  side: left
  picture: /assets/images/number-plate-data/labelled-pictures-added-to-the-dataset.webp
  description: Labelled pictures added to the dataset
  style: white
  space: 14
---
