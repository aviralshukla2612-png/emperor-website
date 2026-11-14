const { execSync } = require('child_process');
const res = execSync('ffmpeg -i "d:/emperor ss/public/bg/frame1.jpg" -vf crop=2560:2:0:150 -f rawvideo -pix_fmt gray pipe:1');
let pts = [];
for (let x = 0; x < 2560; x++) {
  if (res[x] > 40) pts.push(x);
}
console.log('Row 150 points:', pts[0], pts[pts.length - 1], 'Center:', (pts[0] + pts[pts.length - 1]) / 2);
