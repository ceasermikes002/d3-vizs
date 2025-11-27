// Streamgraph visualization implementation
document.addEventListener('DOMContentLoaded', function() {
    // Configuration parameters
    const n = 20; // number of layers
    const m = 200; // number of samples per layer
    const k = 10; // number of bumps per layer

    // Chart dimensions
    const width = 928;
    const height = 500;

    // Create scales
    const x = d3.scaleLinear([0, m - 1], [0, width]);
    const y = d3.scaleLinear([0, 1], [height, 0]);
    const z = d3.interpolateCool;

    // Create area generator
    const area = d3.area()
        .x((d, i) => x(i))
        .y0(d => y(d[0]))
        .y1(d => y(d[1]));

    // Create stack generator
    const stack = d3.stack()
        .keys(d3.range(n))
        .offset(d3.stackOffsetWiggle)
        .order(d3.stackOrderNone);

    // Bump function for generating realistic random data
    function bump(a, n) {
        const x = 1 / (0.1 + Math.random());
        const y = 2 * Math.random() - 0.5;
        const z = 10 / (0.1 + Math.random());
        for (let i = 0; i < n; ++i) {
            const w = (i / n - y) * z;
            a[i] += x * Math.exp(-w * w);
        }
    }

    function bumps(n, m) {
        const a = [];
        for (let i = 0; i < n; ++i) a[i] = 0;
        for (let i = 0; i < m; ++i) bump(a, n);
        return a;
    }

    // Generate random data
    function randomize() {
        const layers = stack(d3.transpose(Array.from({length: n}, () => bumps(m, k))));
        y.domain([
            d3.min(layers, l => d3.min(l, d => d[0])),
            d3.max(layers, l => d3.max(l, d => d[1]))
        ]);
        return layers;
    }

    // Create SVG container
    const svg = d3.select("#streamgraph-container")
        .append("svg")
        .attr("viewBox", [0, 0, width, height])
        .attr("width", width)
        .attr("height", height)
        .attr("style", "max-width: 100%; height: auto;");

    // Create initial paths
    const path = svg.selectAll("path")
        .data(randomize)
        .join("path")
        .attr("d", area)
        .attr("fill", () => z(Math.random()));

    // Animation loop
    async function animate() {
        while (true) {
            // Wait for transition to complete
            await path
                .data(randomize)
                .transition()
                .delay(1000)
                .duration(1500)
                .attr("d", area)
                .attr("fill", () => z(Math.random()))
                .end();
        }
    }

    // Start animation
    animate().catch(console.error);
});