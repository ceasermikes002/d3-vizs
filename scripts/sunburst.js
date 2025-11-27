document.addEventListener('DOMContentLoaded', () => {
  const width = 960;
  const height = 600;

  const svg = d3.select('#treemap-container')
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height])
    .attr('style', 'max-width: 100%; height: auto; background:white');

  const data = {
    name: 'root',
    children: [
      { name: 'Analytics', children: [
        { name: 'Charts', value: 12 },
        { name: 'Maps', value: 8 },
        { name: 'Dashboards', value: 6 }
      ]},
      { name: 'Models', children: [
        { name: 'Forecast', value: 10 },
        { name: 'Segmentation', value: 7 }
      ]},
      { name: 'Data', children: [
        { name: 'ETL', value: 11 },
        { name: 'Warehousing', value: 9 },
        { name: 'Streaming', value: 5 }
      ]}
    ]
  };

  const root = d3.hierarchy(data)
    .sum(d => d.value)
    .sort((a, b) => b.value - a.value);

  d3.treemap()
    .size([width, height])
    .padding(2)
    .round(true)(root);

  const categories = root.children.map(d => d.data.name);
  const color = d3.scaleOrdinal(categories, d3.schemeTableau10);

  const node = svg.selectAll('g')
    .data(root.leaves())
    .join('g')
    .attr('transform', d => `translate(${d.x0},${d.y0})`);

  node.append('rect')
    .attr('id', d => (d.leafId = `leaf-${Math.random().toString(36).slice(2)}`))
    .attr('width', d => d.x1 - d.x0)
    .attr('height', d => d.y1 - d.y0)
    .attr('fill', d => color(d.parent.data.name))
    .attr('stroke', '#fff');

  node.append('clipPath')
    .attr('id', d => (d.clipId = `clip-${Math.random().toString(36).slice(2)}`))
    .append('use')
    .attr('href', d => `#${d.leafId}`);

  node.append('text')
    .attr('clip-path', d => `url(#${d.clipId})`)
    .selectAll('tspan')
    .data(d => [d.data.name, d.value])
    .join('tspan')
    .attr('x', 4)
    .attr('y', (d, i) => 14 + i * 14)
    .attr('fill', (d, i) => i ? '#555' : '#000')
    .text(d => d);

  node.append('title')
    .text(d => `${d.ancestors().map(d => d.data.name).reverse().join(' / ')}\nValue: ${d.value}`);
});
