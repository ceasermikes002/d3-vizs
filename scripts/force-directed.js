document.addEventListener('DOMContentLoaded', () => {
  const width = 960;
  const height = 600;

  const svg = d3.select('#force-container')
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height])
    .attr('style', 'max-width: 100%; height: auto; background: white');

  const nodes = Array.from({ length: 20 }, (_, i) => ({ id: i }));
  const links = Array.from({ length: 30 }, () => ({
    source: Math.floor(Math.random() * nodes.length),
    target: Math.floor(Math.random() * nodes.length)
  })).filter(d => d.source !== d.target);

  const simulation = d3.forceSimulation(nodes)
    .force('link', d3.forceLink(links).id(d => d.id).distance(60).strength(0.7))
    .force('charge', d3.forceManyBody().strength(-80))
    .force('center', d3.forceCenter(width / 2, height / 2))
    .force('collision', d3.forceCollide(16));

  const link = svg.append('g')
    .attr('stroke', '#aaa')
    .attr('stroke-width', 1.5)
    .selectAll('line')
    .data(links)
    .join('line');

  const node = svg.append('g')
    .attr('stroke', '#fff')
    .attr('stroke-width', 1.5)
    .selectAll('circle')
    .data(nodes)
    .join('circle')
    .attr('r', 8)
    .attr('fill', d => d3.schemeTableau10[d.id % 10])
    .call(d3.drag()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.3).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      })
    );

  const label = svg.append('g')
    .attr('font-family', 'sans-serif')
    .attr('font-size', 10)
    .selectAll('text')
    .data(nodes)
    .join('text')
    .text(d => `Node ${d.id}`)
    .attr('fill', '#333');

  simulation.on('tick', () => {
    link
      .attr('x1', d => d.source.x)
      .attr('y1', d => d.source.y)
      .attr('x2', d => d.target.x)
      .attr('y2', d => d.target.y);

    node
      .attr('cx', d => d.x)
      .attr('cy', d => d.y);

    label
      .attr('x', d => d.x + 10)
      .attr('y', d => d.y + 4);
  });
});
