# Rendering

## Art direction

A concrete wall at night, tagged with spray paint, with a few worn stickers (42 school, TypeScript / React stack, subject) and an interface made of glass panels placed on top.

The wall is a darkened photo of board-formed concrete (Poly Haven, CC0). The line, the points and the title are painted live by the paint engine described below, none of them is an image.

An SVG spray can (42 logo, in the colors of the site) follows the nozzle of the engine. It takes the color of the current paint, shakes when the color changes and presses the nozzle down during the spray. When nothing is painted anymore, it falls spinning to the bottom of the screen, then its animation loop stops until the next stroke. It is hidden during *SKIP* and does not start if the user asked for less animation.

The stickers are drawn in SVG, one presenter per drawing in `web/src/features/graffiti/features/stickers/components/presenters/`, and `web/src/features/graffiti/features/stickers/configs/ArtsConfig.ts` gives the name and the size of each, and `Sticker` derives the presenter to draw from it: 42 logo, Piscine survivor, Norminette, TypeScript, React, formula `θ₀ + θ₁·km`, car km → €, gradient descent. They are about 8 cm at the scale of the wall and are grouped. Some are scratched down to the white paper, others have a peeling corner or a torn edge. The wear comes from SVG filters, with a fixed random seed per sticker. The 42 logo of the spray can and the one of the sticker come from the same file (`web/src/features/graffiti/shared/features/logo/LogoConfig.ts`).

The rendering settings are in the `configs/` folders of the graffiti sub-features: placement and scale of the stickers (`web/src/features/graffiti/features/stickers/configs/StickersLayoutConfig.ts`), size and starting point of the spray can (`web/src/features/graffiti/features/spray-can/configs/CanSizeConfig.ts`), pace and thickness of the title (`web/src/features/graffiti/features/animation-director/configs/TitlePaintConfig.ts`), default values of the strokes and points (`web/src/features/graffiti/features/animation-director/configs/NozzleConfig.ts`).

The interface panels (θ0, θ1, cost, precision, mileage field, settings) are frosted glass. The colors come from a single palette, see [styles.md](styles.md).

## Animation sequence

The animation shows what the program of the subject does: a gradient descent on the whole dataset, with θ0 and θ1 starting at 0.

1. The title is tagged, the spray can follows the outline of the letters.
2. The interface fades in.
3. The 24 points are painted one by one, in a random order (about 8 s), the spray can moving from point to point. No training at this stage: the distribution of the data is shown.
4. The gradient descent is painted over the 24 points, with the default settings of `npm run train` (lr 0.5, 10,000 iterations). A spray can pass is painted at iterations 0, 1, 2, 4, 8, … (logarithmic scale) and at the last one.
   - With θ0 = θ1 = 0, the estimated price is 0: the first lines are under the chart (which starts at 3,000) and enter it from the bottom. This is the initialization required by the subject.
   - The cost, θ0 and θ1 are updated at each pass. The chip at the top shows the current iteration.
5. The old lines fade: as soon as a new line is painted, the previous one turns entirely gray, and the older a line is, the paler it is (opacity `0.22 + 0.78 × 0.8^age`, never under 22%). Only the last one keeps its color: it is the final regression. The gray fan shows the path traveled by the line.
   - Each line covers the whole width of the chart. Each spray can pass starts from the beginning of the x axis (0 km).
   - The intermediate passes are painted fast and with little paint, so few drips. The last one is slow and loaded.
   - *SKIP* button to go directly to the final state, during the intro as well as during a restarted training.
   - The lines go over the points. Once the descent is finished, the points are repainted over the final line to stay readable.
6. The interface becomes interactive: prediction of a price from a mileage, and a *TAG* button that replays the same gradient descent with another learning rate (demonstration of divergence above 1.76).
   - The passes of a diverging descent are painted in yellow, but θ explodes in the first iterations and the line leaves the screen almost immediately. At 1440 × 900, 3 yellow passes are visible at α = 1.77, only 1 at 1.8 and 1.9, and none from 2 on. The divergence is then read in the cost curve, the θ0, θ1 chips and the precision, and the slider warning.

### Mileage input

The field accepts what is typed on a French keyboard: `100 000` and `100,5` are cleaned (`normalizeMileage`) before going through `parseMileage` of `core/`, the same parser as the CLI. An invalid input shows an error message. A valid mileage whose price falls outside the displayable scale (beyond 10 million euros in absolute value) shows "price out of the displayable range for this mileage" instead of a mute dash. The price marker on the wall disappears when its point leaves the screen.

### Special cases

- Without WebGL2, or if the wall photo fails to load, nothing is painted. The error goes to the console and the interface directly shows the trained model, with the prediction, the cost and the precision (`PaintlessDirector`). Since the wall stays empty, the dashboard shows the chart instead of the "wall" view: CHART is active from the start, and turning DATA off goes back to the chart.
- With the system setting "reduce motion", the intro and each training directly paint their final state, like *SKIP*. See [accessibility.md](accessibility.md).
- During a resize, the paint already laid down follows the chart and the title like a stretched image, without recomputation. 300 ms after the last event, a sharp version is computed in the background and replaces it with a fade. During the intro, a height change of less than 15% (the address bar on mobile) does not trigger this recomputation.
- *SKIP* shows a final state computed in the background since the start of the animation. Before, it was painted in one block on click: the page froze for 0.8 to 1.2 s (measured between 617 and 1526 px wide), and for more than 6 s in headless Chromium with software WebGL. If you click very early, there is still a short delay during which the wall is frozen, but the page no longer freezes.

## Paint engine

The engine deposits a thickness of paint pixel by pixel, then lets it run where there is too much.

Each painted element (title, points, each line) has its own layer, a grid that stores a thickness and a color per pixel. The layers are separate so that an old line can be faded without touching the rest.

The nozzle moves along a path (line, letters of the title) or stays in place (points), and sprays droplets. The slower it goes, the more paint it deposits. Where the thickness exceeds a threshold, the paint runs downward (thin film simulation), so drips appear by themselves where the nozzle loaded too much. As long as a layer is wet, the engine makes it run and redraws the whole wall at every frame: after *SKIP*, the drips continue for about twenty seconds. With reduced motion, the final wall is dried at once before being displayed, so nothing moves and the engine stops.

At render time, the relief is computed from the thickness to give a wet reflection over the wall. When a new line arrives, the opacity of the layer of each old line goes down, drips included.

The split of the engine into classes (`PaintEngine`, `Scheduler`, `PaintLayer`) is described in [architecture.md](architecture.md#the-engine).
