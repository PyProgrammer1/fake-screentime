// code.js
function closeiframe(action) {

window.parent.postMessage(action, "*");



}
function appendDigit(digit) {
const input = document.getElementById('code-input');
if (input.value.length < input.maxLength) {
input.value += digit;
}
}
function clearCode() {
const input = document.getElementById('code-input');
input.value = input.value.slice(0, -1);
}
function submitCode() {
const codeValue = document.getElementById('code-input').value;
window.top.postMessage({ type: "code-value", value: codeValue }, "*");
closeiframe("code-success");
}
function appendDigit(digit) {
const input = document.getElementById('code-input');
if (input.value.length < input.maxLength) {
input.value += digit;
}
}
function clearCode() {
const input = document.getElementById('code-input');
input.value = input.value.slice(0, -1);
}
   
// Now define updateCircles and override the functions
function updateCircles() {
const input = document.getElementById('code-input');
const circles = document.querySelectorAll('#code-circles .circle');
for (let i = 0; i < circles.length; i++) {
if (i < input.value.length) {
circles[i].style.background = '#333';
} else {
circles[i].style.background = '#fff';
}
}
if (input.value.length === input.maxLength) {

submitCode();
}
}
// Save original functions
const origAppendDigit = appendDigit;
appendDigit = function(digit) {
origAppendDigit(digit);
updateCircles();
};
const origClearCode = clearCode;
clearCode = function() {
origClearCode();
updateCircles();
};
document.addEventListener('DOMContentLoaded', updateCircles);