document.addEventListener('DOMContentLoaded', () => {
  const width = 700;
  const radius = width / 6;

  const svg = d3.select('#sunburst-container')
    .append('svg')
    .attr('width', width)
    .attr('height', width)
    .attr('viewBox', [0, 0, width, width])
    .style('font', '10px sans-serif')
    .attr('style', 'max-width: 100%; height: auto; background:white');

  const color = d3.scaleOrdinal(d3.quantize(d3.interpolateRainbow, 12));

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

  const partition = data => {
    const root = d3.hierarchy(data)
      .sum(d => d.value)
      .sort((a, b) => b.value - a.value);
    return d3.partition()
      .size([2 * Math.PI, root.height + 1])
      (root);
  };

  const root = partition(data);
  root.each(d => d.current = d);

  const arc = d3.arc()
    .startAngle(d => d.x0)
    .endAngle(d => d.x1)
    .padAngle(d => Math.min((d.x1 - d.x0) / 2, 0.01))
    .padRadius(radius * 1.5)
    .innerRadius(d => d.y0 * radius)
    .outerRadius(d => Math.max(d.y0 * radius, d.y1 * radius - 1));

  const g = svg.append('g')
    .attr('transform', `translate(${width / 2},${width / 2})`);

  const path = g.append('g')
    .selectAll('path')
    .data(root.descendants().slice(1))
    .join('path')
    .attr('fill', d => { while (d.depth > 1) d = d.parent; return color(d.data.name); })
    .attr('d', d => arc(d.current));

  path.filter(d => d.children)
    .style('cursor', 'pointer')
    .on('click', clicked);

  path.append('title')
    .text(d => `${d.ancestors().map(d => d.data.name).reverse().join('/')}\n${format(d.value)}`);

  const label = g.append('g')
    .attr('pointer-events', 'none')
    .attr('text-anchor', 'middle')
    .style('user-select', 'none')
    .selectAll('text')
    .data(root.descendants().slice(1))
    .join('text')
    .attr('dy', '0.35em')
    .attr('fill', '#000')
    .style('display', d => labelVisible(d.current) ? null : 'none')
    .attr('transform', d => labelTransform(d.current))
    .text(d => d.data.name);

  const parent = g.append('circle')
    .datum(root)
    .attr('r', radius)
    .attr('fill', 'none')
    .attr('pointer-events', 'all')
    .on('click', clicked);

  function clicked(event, p) {
    parent.datum(p.parent || root);

    const xScale = d3.scaleLinear()
      .domain([p.x0, p.x1])
      .range([0, 2 * Math.PI]);

    root.each(d => d.target = {
      x0: xScale(d.x0),
      x1: xScale(d.x1),
      y0: Math.max(0, d.y0 - p.depth),
      y1: Math.max(0, d.y1 - p.depth)
    });

    const t = g.transition().duration(750);

    path.transition(t)
      .tween('data', d => {
        const i = d3.interpolate(d.current, d.target);
        return t => d.current = i(t);
      })
      .attr('d', d => arc(d.current));

    label.filter(d => labelVisible(d.target))
      .transition(t)
      .style('display', null)
      .attr('transform', d => labelTransform(d.target));

    label.filter(d => !labelVisible(d.target))
      .transition(t)
      .style('display', 'none');
  }

  function labelVisible(d) {
    return d.y1 <= 3 && d.y0 >= 1 && (d.x1 - d.x0) > 0.03;
  }

  function labelTransform(d) {
    const x = (d.x0 + d.x1) / 2 * 180 / Math.PI;
    const y = (d.y0 + d.y1) / 2 * radius;
    return `rotate(${x - 90}) translate(${y},0) rotate(${x < 180 ? 0 : 180})`;
  }

  const format = d3.format(',d');
});
