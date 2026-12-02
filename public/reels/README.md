Reels for the "Watch me build in public" section (card list and links: REELS in main.js).

Per reel N:
  reel-N-preview.webm  6 s, 480 px wide, no audio, VP9 crf 38   (card loop)
  reel-N-preview.mp4   6 s, 480 px wide, no audio, H.264 crf 30 (card loop, Safari)
  reel-N-full.mp4      full reel, 720 px wide, AAC audio, H.264 crf 28 (opens on click)
  reel-N.webp          poster from second 1, 600 px wide, quality 75

To add a reel, make the four files from the original (input.mp4):
  ffmpeg -i input.mp4 -t 6 -an -vf scale=480:-2 -c:v libx264 -preset slow -crf 30 -pix_fmt yuv420p -movflags +faststart reel-N-preview.mp4
  ffmpeg -i input.mp4 -t 6 -an -vf scale=480:-2 -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 reel-N-preview.webm
  ffmpeg -i input.mp4 -vf scale=720:-2 -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart reel-N-full.mp4
  ffmpeg -ss 1 -i input.mp4 -frames:v 1 -vf scale=600:-2 poster.png   (then save as reel-N.webp, quality 75)
then set ready: true for that reel in REELS.
