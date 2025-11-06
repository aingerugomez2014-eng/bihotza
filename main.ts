input.onButtonPressed(Button.B, function () {
    for (let index = 0; index < 1e+38; index++) {
        basic.showLeds(`
            . . . . .
            . # . # .
            # . # . #
            . # . # .
            . . # . .
            `)
        basic.pause(100)
        basic.showIcon(IconNames.SmallHeart)
        basic.pause(100)
    }
})
