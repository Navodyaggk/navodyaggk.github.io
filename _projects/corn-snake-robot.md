---
title: Corn-snake-inspired robot
published: true
order: 13
category: Robotics and automation
label: University project, 2024. Team lead, team of four
summary: A robot made of segments. It slithers from side to side, so it can move through narrow, uneven spaces.
tools:
- SolidWorks
- 3D printing
- STM32
- Servo motors
private: false
picture: /assets/images/corn-snake-robot/the-finished-snake-robot.webp
picture_description: The finished snake robot
picture_style: cutout
card_text: A segmented robot that slithers from side to side.
card_tools: SolidWorks, STM32
card_style: cutout
featured: 1
feature_text: A robot made of segments. It slithers from side to side, so it can move through narrow, uneven spaces. I led a team of four.
feature_tools: SolidWorks, 3D printing, STM32
slides:
- picture: /assets/images/corn-snake-robot/the-finished-snake-robot.webp
  description: The finished snake robot
  style: cutout
- picture: /assets/images/corn-snake-robot/3d-model-of-one-body-segment.webp
  description: 3D model of one body segment
  style: cutout
- picture: /assets/images/corn-snake-robot/the-stm32-board-on-the-robot-s-body.jpg
  description: STM32 board and wiring on the robot
  style: photo
- picture: /assets/images/corn-snake-robot/circuit-diagram-ten-servo-motors-and-one-stm32-b.jpg
  description: Circuit diagram with ten motors and one STM32 board
  style: white
sections:
- type: text
  heading: The idea came from nature
  text: |-
    Snake scales grip the ground more sideways than forwards. So when a wave moves along the body, it pushes the snake ahead.

    We copied this with a chain of printed segments. Each one has small scales on its belly.

    **My role:** I led the team of four. I designed the 3D-printed body and the control system.
- type: pictures
  heading: Three kinds of segment
  text: Head, middle and tail, modelled in SolidWorks and printed in PLA+ plastic. The middle segment has a pocket for the motor.
  columns: '2'
  height: tall
  pictures:
  - picture: /assets/images/corn-snake-robot/3d-models-of-the-head-middle-and-tail-segments.webp
    title: CAD design
    caption: Head (left), middle segment (right) and tail (below)
    description: 3D models of the head, middle and tail segments
    style: model
    space: 10
  - picture: /assets/images/corn-snake-robot/the-printed-segments-joined-together-with-wires.webp
    title: After 3D printing
    caption: The printed segments joined into the robot’s body
    description: The printed segments joined together, with wires and boards on top
    style: photo
- type: pictures
  heading: Electronics
  text: Ten servo motors are wired to one STM32 board. A buck converter lowers 12 V to a steady 5 V.
  columns: '3'
  height: tall
  pictures:
  - picture: /assets/images/corn-snake-robot/circuit-diagram-ten-servo-motors-and-one-stm32-b.jpg
    caption: The circuit
    description: 'Circuit diagram: ten servo motors and one STM32 board'
    style: diagram
    space: 16
  - picture: /assets/images/corn-snake-robot/the-stm32-board-on-the-robot-s-body.jpg
    caption: The STM32 board on the robot’s body
    description: The STM32 board on the robot’s body
    style: photo
  - picture: /assets/images/corn-snake-robot/the-buck-converter-on-the-robot-s-body.webp
    caption: The buck converter
    description: The buck converter on the robot’s body
    style: photo
- type: formula
  heading: One wave, ten joints
  text: The code gives every motor the same wave, a moment after the one before it. So the wave travels down the body. The angles update every 50 milliseconds.
  formula: θ<sub>i</sub> = 90° + 30° · sin[ (t + 0.5 i) · π / 10 ]
- type: text
  heading: Testing and result
  text: |-
    We checked every motor, then tuned the size, speed and delay of the wave to remove shaking.

    The robot moved well on smooth and slightly rough surfaces. Loose ground was hard.

    The next step is a sidewinding movement and more sensors.
---
