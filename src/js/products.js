// products.js — Tasks 8, 9, 10
import Handlebars from 'handlebars';
import { products } from '../../data.js';

const templateSource = `
<ul class="product-list">
  {{#each products}}
  <li class="product-item">
    <h2 class="name">{{this.name}}</h2>
    <p class="price">Price: {{this.price}}</p>
    <p class="description">{{this.description}}</p>
  </li>
  {{/each}}
</ul>
`;

const template = Handlebars.compile(templateSource);
const container = document.getElementById('productList');
const searchInput = document.getElementById('searchInput');

function render(query = '') {
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );
  container.innerHTML = template({ products: filtered });
}

// Task 10 — search field
searchInput.addEventListener('input', (e) => {
  render(e.target.value);
});

// Initial render
render();
