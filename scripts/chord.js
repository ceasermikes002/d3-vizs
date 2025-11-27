document.addEventListener('DOMContentLoaded', () => {
  const width = 720;
  const height = 720;
  const innerRadius = Math.min(width, height) * 0.5 - 40;
  const outerRadius = innerRadius + 10;

  const svg = d3.select('#chord-container')
    .append('svg')
    .attr('width', width)
    .attr('height', height)
    .attr('viewBox', [0, 0, width, height])
    .attr('style', 'max-width: 100%; height: auto; background:white')
    .append('g')
    .attr('transform', `translate(${width / 2},${height / 2})`);

  const names = ['Alpha', 'Beta', 'Gamma', 'Delta'];
  const matrix = [
    [0, 120, 60, 30],
    [120, 0, 40, 50],
    [60, 40, 0, 80],
    [30, 50, 80, 0]
  ];

  const color = d3.scaleOrdinal(names, d3.schemeTableau10);

  const chord = d3.chord()
    .padAngle(0.05)
    .sortSubgroups(d3.descending)(matrix);

  const arc = d3.arc()
    .innerRadius(innerRadius)
    .outerRadius(outerRadius);

  const ribbon = d3.ribbon()
    .radius(innerRadius);

  const group = svg.append('g')
    .selectAll('g')
    .data(chord.groups)
    .join('g');

  group.append('path')
    .attr('fill', d => color(names[d.index]))
    .attr('stroke', d => d3.color(color(names[d.index])).darker())
    .attr('d', arc);

  group.append('text')
    .each(d => d.angle = (d.startAngle + d.endAngle) / 2)
    .attr('dy', '0.35em')
    .attr('transform', d => `rotate(${d.angle * 180 / Math.PI - 90}) translate(${outerRadius + 6}) ${d.angle > Math.PI ? 'rotate(180)' : ''}`)
    .attr('text-anchor', d => d.angle > Math.PI ? 'end' : null)
    .text(d => names[d.index])
    .attr('fill', '#333');

  svg.append('g')
    .attr('fill-opacity', 0.75)
    .selectAll('path')
    .data(chord)
    .join('path')
    .attr('d', ribbon)
    .attr('fill', d => color(names[d.target.index]))
    .attr('stroke', d => d3.color(color(names[d.target.index])).darker());
});
