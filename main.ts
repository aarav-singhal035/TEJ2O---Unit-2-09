/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Aarav
 * Created on: Dec 2025
 * This program functions as a basic rock paper scissors game
*/

let randomNumber: number = -1
let score = 0

basic.clearScreen()
basic.showIcon(IconNames.Happy)

input.onGesture(Gesture.Shake, function () {
    basic.clearScreen()
    randomNumber = randint(0, 2)

    if (randomNumber == 0) {
        basic.showIcon(IconNames.SmallSquare)
        basic.pause(5000)
        basic.clearScreen()
        basic.showIcon(IconNames.Happy)
    }

    if (randomNumber == 1) {
        basic.showIcon(IconNames.Square)
        basic.pause(5000)
        basic.clearScreen()
        basic.showIcon(IconNames.Happy)
    }

    if (randomNumber == 2) {
        basic.showIcon(IconNames.Scissors)
        basic.pause(5000)
        basic.clearScreen()
        basic.showIcon(IconNames.Happy)
    }
})

input.onButtonPressed(Button.A, function () {
    basic.clearScreen()
    score = score + 1
    basic.clearScreen()
    basic.showIcon(IconNames.Yes)
    basic.pause(500)
    basic.clearScreen()
})

input.onButtonPressed(Button.B, function () {
    basic.clearScreen()
    basic.showString("Score: " + score)
    basic.showIcon(IconNames.Happy)
})
