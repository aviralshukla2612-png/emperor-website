const { execSync } = require('child_process');
// Let's sample multiple rows to find the exact circle center in the 2560x1440 video
for (let y = 200; y <= 800; y += 100) {
  try {
    const res = execSync(`ffmpeg -i "d:/emperor ss/public/bg/frame1.jpg" -vf crop=2560:2:0:${y} -f rawvideo -pix_fmt gray pipe:1`);
    let pts = [];
    for (let x = 0; x < 2560; x++) {
      if (res[x] > 40) pts.push(x);
    }
    if (pts.length > 0) {
      console.log(`y=${y}: min=${pts[0]}, max=${pts[pts.length-1]}, center=${(pts[0]+pts[pts.length-1])/2}`);
    }
  } catch (e) {}
}
