 /*  
Author: Matthew Tolle 
File Name: script.js
Date: 11/25/2026
*/

const rtoggleBtn = document.getElementById('rtoggleBtn');
const rnav = document.getElementById('rnavmenu');
const ltoggleBtn = document.getElementById('ltoggleBtn');
const lnav = document.getElementById('lnavmenu');

rtoggleBtn.addEventListener('click', () => {
  rnav.classList.toggle('open');
});   

ltoggleBtn.addEventListener('click', () => {
  lnav.classList.toggle('open');
});   