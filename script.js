const canvas = document.getElementById('canvas');
const box = document.getElementById('box');
const ctx = canvas.getContext('2d');

let w = canvas.width = window.innerWidth;
let h = canvas.height = window.innerHeight;

let boxW = box.width;
let boxH = box.height;

console.log(boxW, boxH);

// The dithering pattern
const bayerMatrix = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];

// Normalize to 0-1 range
const normalizedBayer = bayerMatrix.map(row => 
  row.map(val => val / 16)
);

const blockSize = 4;

let time = 0;
let startingPosition = { x: 100, y: 100 };
let size = 0;

function animate() {
  time += 0.10;

  size = 1 * time * 100;

  // Get mouse position relative to canvas and make it startingPosition onClick
    canvas.onmousedown = function(e) {
        time = 0; // Reset size on click
      const rect = canvas.getBoundingClientRect();
      startingPosition.x = e.clientX - rect.left;
      startingPosition.y = e.clientY - rect.top;
    };

  for (let y = 0; y < canvas.height; y += blockSize) {
    for (let x = 0; x < canvas.width; x += blockSize) {

    let brightness = 0;

    const dx = x - startingPosition.x;
    const dy = y - startingPosition.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    brightness += Math.max(0.1, 1 - Math.abs((dist - size) / 35));
      
    //   // Create moving wave patterns
    //   const wave1 = Math.sin(x * 0.008 + time) * 0.5 + 0.5;
    //   const wave2 = Math.cos(y * 0.008 - time * 0.7) * 0.5 + 0.5;
      
    //   // Combine them (average)
    //   const brightness = (wave1 + wave2) / 2;
      
      // Apply dithering (same as before)
      const bayerX = (x / blockSize) % 4;
      const bayerY = (y / blockSize) % 4;
      const threshold = normalizedBayer[bayerY][bayerX];
      
      ctx.fillStyle = brightness > threshold ? '#ccc' : '#222';
      ctx.fillRect(x, y, blockSize, blockSize);
    }
  }
  
  requestAnimationFrame(animate);
}

animate();