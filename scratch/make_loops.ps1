# 1. Create Ping-Pong (Forward + Reverse) Seamless Loop
ffmpeg -y -i "d:\emperor ss\public\bg\hero-animation.mp4" -filter_complex "[0:v]split=2[f][b];[b]reverse[r];[f][r]concat=n=2:v=1[v]" -map "[v]" -an -c:v libx264 -crf 18 -pix_fmt yuv420p "d:\emperor ss\public\bg\hero-animation-pingpong.mp4"

# 2. Create Crossfade Seamless Loop (1.2s crossfade between end and start)
# To do a perfect crossfade loop:
# We take the first 1.2s of video, and crossfade it with the last 1.2s of video.
ffmpeg -y -i "d:\emperor ss\public\bg\hero-animation.mp4" -filter_complex "[0:v]split=2[v1][v2];[v1]trim=start=1.2,setpts=PTS-STARTPTS[main];[v2]trim=end=1.2,setpts=PTS-STARTPTS[start];[0:v]trim=start=4.8,setpts=PTS-STARTPTS[end];[end][start]xfade=transition=fade:duration=1.2:offset=0[fade];[main][fade]concat=n=2:v=1[v]" -map "[v]" -an -c:v libx264 -crf 18 -pix_fmt yuv420p "d:\emperor ss\public\bg\hero-animation-crossfade.mp4"
