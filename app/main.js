import style from './style.css';

const frameworks = [
  { name: 'React',   madeBy: 'Meta',    description: 'UI library; component-based; JSX; unidirectional data flow.' },
  { name: 'Angular', madeBy: 'Google',  description: 'Full MVC framework; TypeScript-first; two-way binding via NgModel.' },
  { name: 'Vue',     madeBy: 'Community', description: 'Progressive framework; gentle learning curve; Options & Composition API.' },
];

const app = document.getElementById('app');

const section = document.createElement('section');
section.classList.add('frameworks-overview');

const header = document.createElement('h2');
header.textContent = 'UI Frameworks at a Glance';
section.appendChild(header);

const gridContainer = document.createElement('div');
gridContainer.classList.add('frameworks-grid');

