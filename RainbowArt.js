var choice = '1';
var brushSize = 30;
var sizeSlider;
var screenbg;
var erasing = false;
var brushType = 'line';

var colors = [
    [255, 0, 0],
    [255, 165, 0],
    [255, 255, 0],
    [0, 200, 0],
    [0, 100, 255],
    [75, 0, 130],
    [200, 0, 255]
];

var previousX;
var previousY;
var artCanvas;
var artSketchInstance;

var artSketch = function(p) {

    p.setup = function() {

        var container = document.getElementById('art-container');

        var canvas = p.createCanvas(
            container.clientWidth,
            550
        );

        canvas.parent('art-container');

        artCanvas = p;

        p.pixelDensity(1);

        screenbg = p.color(255);
        p.background(screenbg);

        createToolbar(p);

    };

    function createToolbar(p) {

        // Toolbar container
        var toolbar = document.createElement('div');

        toolbar.id = 'art-toolbar';

        document.getElementById('art-container')
            .insertBefore(
                toolbar,
                document.getElementById('art-container').firstChild
            );

        // Brush size label
        var sizeLabel = document.createElement('label');

        sizeLabel.innerText = 'Size:';

        toolbar.appendChild(sizeLabel);

        // Brush size slider
        sizeSlider = p.createSlider(5, 100, 30);

        sizeSlider.parent(toolbar);

        sizeSlider.style('width', '85px');

        // Rainbow color buttons
        for (let i = 0; i < 7; i++) {

            let colorButton = p.createButton('');

            colorButton.parent(toolbar);

            colorButton.size(25, 25);

            colorButton.style(
                'background-color',
                'rgb(' + colors[i].join(',') + ')'
            );

            colorButton.style('border', '1px solid #555');

            colorButton.style('border-radius', '50%');

            colorButton.style('padding', '0');

            colorButton.mousePressed(function() {

                choice = String(i + 1);

                erasing = false;

            });

        }

        // Line brush
        let lineButton = p.createButton('Line');

        lineButton.parent(toolbar);

        lineButton.mousePressed(function() {

            brushType = 'line';

            erasing = false;

        });

        // Stipple brush
        let stippleButton = p.createButton('Stipple');

        stippleButton.parent(toolbar);

        stippleButton.mousePressed(function() {

            brushType = 'stipple';

            erasing = false;

        });

        // Eraser
        let eraserButton = p.createButton('Erase');

        eraserButton.parent(toolbar);

        eraserButton.mousePressed(function() {

            erasing = true;

        });

        // Clear button
        let clearButton = p.createButton('Clear');

        clearButton.parent(toolbar);

        clearButton.mousePressed(function() {

            p.background(screenbg);

        });

        // Save Artwork button
        let saveButton = p.createButton('Save Artwork');

        saveButton.parent(toolbar);

        saveButton.mousePressed(function() {

            p.saveCanvas('my-rainbow-artwork', 'png');

        });

        // Style toolbar buttons
        let allButtons = p.selectAll('#art-toolbar button');

        for (let b of allButtons) {

            b.style('font-size', '12px');

            b.style('padding', '5px 8px');

            b.style('margin', '0');

            b.style('cursor', 'pointer');

        }

    }

    p.draw = function() {

        brushSize = sizeSlider.value();

        if (
            p.mouseIsPressed &&
            p.mouseY >= 0 &&
            p.mouseY < p.height
        ) {

            drawBrush(p);

        }

    };

    function drawBrush(p) {

        let currentColor;

        if (erasing) {

            currentColor = p.color(255);

        } else {

            let index = parseInt(choice) - 1;

            currentColor = p.color(
                colors[index][0],
                colors[index][1],
                colors[index][2]
            );

        }

        if (brushType == 'line') {

            // Smooth line brush
            p.stroke(currentColor);

            p.strokeWeight(brushSize);

            p.strokeCap(p.ROUND);

            if (previousX !== undefined) {

                p.line(
                    previousX,
                    previousY,
                    p.mouseX,
                    p.mouseY
                );

            } else {

                p.noStroke();

                p.fill(currentColor);

                p.circle(
                    p.mouseX,
                    p.mouseY,
                    brushSize
                );

            }

        } else if (brushType == 'stipple') {

            // Stipple brush
            p.noStroke();

            p.fill(currentColor);

            for (let i = 0; i < 20; i++) {

                let offsetX = p.random(-brushSize, brushSize);

                let offsetY = p.random(-brushSize, brushSize);

                if (
                    offsetX * offsetX + offsetY * offsetY <
                    brushSize * brushSize
                ) {

                    p.circle(
                        p.mouseX + offsetX,
                        p.mouseY + offsetY,
                        p.random(2, 5)
                    );

                }

            }

        }

        previousX = p.mouseX;

        previousY = p.mouseY;

    }

    // Reset brush position
    p.mouseReleased = function() {

        previousX = undefined;

        previousY = undefined;

    };

    // Resize canvas
    p.windowResized = function() {

        resizeArtCanvas();

    };

};


// Start drawing studio only once
function startArt() {

    if (!artSketchInstance) {

        artSketchInstance = new p5(artSketch);

    }

}


// Resize drawing canvas to fit portfolio
function resizeArtCanvas() {

    if (artCanvas) {

        var container = document.getElementById('art-container');

        artCanvas.resizeCanvas(
            container.clientWidth,
            550
        );

    }

}