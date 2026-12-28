---
title: Grid-following robot
published: true
order: 5
category: Robotics and automation
label: University project, 2020
summary: A small robot that follows the black lines of a grid and visits several stops in the shortest time.
tools:
- Arduino
- IR sensors
- Line following
private: false
picture: /assets/images/grid-following-robot/the-grid-following-robot.jpg
picture_description: The grid-following robot
picture_style: photo
card_text: A small robot that follows a grid and finds the shortest route.
card_tools: Arduino, IR sensors
card_picture: /assets/images/grid-following-robot/grid-following-robot.webp
card_style: photo
card_focus: 50% 66%
featured: 0
sections:
- type: picture_text
  heading: How it sees the line
  text: |-
    A row of infrared (IR) sensors sits at the front. Dark lines reflect less infrared light than the pale floor, so the sensors can tell them apart.

    An Arduino board reads the sensors and keeps the robot on the line.
  side: left
  picture: /assets/images/grid-following-robot/grid-following-robot.webp
  description: The row of IR sensors with its lights on
  style: photo
  focus: 50% 70%
- type: picture_text
  heading: How it finds its way
  text: |-
    The robot follows a planned route through the grid, from the start point to the end point.

    The route passes each stop and stays short, to save travel time.
  side: right
  picture: /assets/images/grid-following-robot/the-grid-with-the-planned-route-marked-in-blue.webp
  description: The grid with the planned route marked in blue
  style: photo
---
