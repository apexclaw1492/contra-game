# 🕹️ Contra in HTML5 - Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.
>
> **Goal:** A single-player side-scrolling run-and-gun game, inspired by the original, but made for a fun fast style game which will support modern elements
>

---

## 🧱 Architecture

### Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Game Engine** | HTML5 Canvas + JavaScript (p5.js) | 2D core, animation |
| **Physics** | Roll-your-own physics code | Lightweight perf |
| **Levels Data** | Tiled (JSON) | Flexible design |
| **Art Pipeline** | pixel-art skill | Sprites, tiles |
| **Coding Agents** | OpenCode / Claude Code | Auto-coding boost |
| **Audio** | WebAudio API | shoot, explosion, etc. |
| **Version Control**| git| Code-Hosting |

### Project Structure

```
contra-game/
	index.html         # Main entry point, web page setup
 game.js                Main game logic code
	style.css              # Basic css for game elements
 assets/
	images/
	levels/
		level_1.json         # Level structure design
 sfx/
 test/         Tests to ensure best play

 plan/

README.md        Documentation
```

---

## 🎯 Phase 1: MVP - Core Mechanics

Bite-sized tasks to realize essential engine as described in the documentation (before working on anything else). Remember to plan and test frequently!

### 1. Set up Project and Canvas

Setup: Setting up a github project including the index.html file, linking the P5 library by CDN. Setup CSS and then defining the main entry point.

Setup Instructions:
Create files such as the main html, css and set to a working build

### 2. Character movement and Sprite

Character Function: create the character and all the movement associated, and then link it to the

character Function: includes

Set up: the character to load sprites set the X and Y points inside a limited map so the character does not move out of area

Action: Implement movement

Action: Write test and verification cases for different movements

Tests:
Test to determine the movement
test if borders stop the character going off screen

### 3. Create and Update the Projectile

Setup: write the test case prior to setting the code to ensure that there is an initial hit and that this code has functionality for the next cases
To pass cases:
1. Code out the initial projectile
2. Have the project move in a straight line
3. Destroy upon hit or is out of site

### 4. Implement Controls – Keys and Mobile

Use the action commands to implement full mobile support
set the control and input for mobile and the function handling the new input
Implement the touch components for the mobile
Write JEST cases to test button combinations on mobile to ensure no combinations will occur

Tests use every button for the most accuracy, 60fps is also something to consider when it comes to input from the player so that input delay does not hinder the end output

### 5. Make Scrolling Map

Level Design code creation for the map
Set the parameters that the code runs, like setting a zoom parameter to not cause rendering errors.
Load the map into function

### 6. Initial Enemies

The initial enemy object should be set and tested, this includes:

AI
Sprites
Damages
Hit Points
Movement Patterns
Death
Write jest test to make sure the parameters for all the values are there, and that there isn´t any missing functions that are needed for the next implementation phases

### 7. Collision detections

Collision is a key function and is essential in the game code, first set the action for the projectile, the collision of the character, collision to the environment and most important of everything include collision to specific hitable point for enemy like specific points in the characters.

Important, make collision scalable for more implementation phases.


---

## 🎯 Phase 2: Gameplay Loop Refinements

Here is the expansion of functions that has all ready been made and the construction of new implementation:

### Expand Character Movement and make state checks

Implement animations for movement to ensure that the game feel nice and has responsiveness to the gameplay. As part of animation, create the state changes involved for multiple inputs.

### Improve AI and Movement Patterns

Implementation of movement that are smooth and not direct. Code out specific waypoints that enemies are supposed to set foot or look at from where the code it running for it
Implement patrol patterns too

Test ensure that the AI is not broken by using multithread or async functionality during testing function calls

### Create Weapons Systems and Upgrade

For specific point in the game, weapons will be made, this function contains implementation for how weapons are and act for the character to grab during the game

Weapon Systems consist of:

Multiple Weapons.
Specific timers and functions to avoid too many calls for objects
Damage multiplier and changes to projectile depending on the weapon

Implement jest test to try out weapons using MOCK functions, ensure that there are no function breakage by running multiple functions. Also there are no buffer problems

### Add End Game Conditions

End the Game from: run out of lives, reach to boss battle and succeed
Write new Test function with jest to create Mock that run the code and return a PASS report


---

## 🎯 Phase 3: Level Designs and Game Polish

Expand Level Design (with graphics and details)
Enhance and add levels and improve levels in design terms through images. Make sure to add a scalable option that will no require the images to be hard coded directly into the system and uses and async call and load function


Add enemy variety
Expanding code with new characters, attacks and code. This should increase time more and more as difficulty grows. Add different mechanics for old characters that would keep more difficulty then previous ones. Implement inheritance for base class character to make the code simpler to read and implement

Introduce Mini-Boss and Boss
Creating new class for BOSS, having different stages that the boss character can alternate in. Create AI patterns that move with different stages. Finally test to make sure all scenarios that player can make as options are considered for this boss.


Implement new function such as the score keeper and score hud. Also set a limiter
Add difficulty option and add to new menu at the start screen



---

### 🚀 Additional Tools & Skills Needed:
All skills are loaded and ready