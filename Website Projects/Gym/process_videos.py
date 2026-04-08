#!/usr/bin/env python3
"""
VGLOW Fitness Hero Deck Video Processor
Converts raw gym videos into cinematic 1080×1920 portrait clips with grading
"""

import subprocess
import sys
from pathlib import Path

# Configuration
SOURCE_DIR = Path("/Users/abhilashtom/Website Projects/Gym/Gym Videos")
OUTPUT_DIR = Path("/Users/abhilashtom/Website Projects/Gym/assets/videos")
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

# Video processing configuration
# [output_name, start_time, duration, label]
VIDEOS = [
    ("hero-deck-1.mp4", 0, "Torque Station"),
    ("hero-deck-2.mp4", 2, "Premium Facility"),
    ("hero-deck-3.mp4", 1, "Push Your Limits"),
    ("hero-deck-4.mp4", 3, "Hammer Strength"),
    ("hero-deck-5.mp4", 0, "Elite Training"),
    ("hero-deck-6.mp4", 2, "Life Fitness"),
]

# FFmpeg filter chain for cinematic grading
FILTER_CHAIN = (
    "scale=1080:1920:flags=lanczos,"
    "curves=red='0/0 0.3/0.28 0.7/0.75 1/1':green='0/0 0.3/0.29 0.7/0.71 1/0.97':blue='0/0.04 0.3/0.28 0.7/0.68 1/0.93',"
    "eq=contrast=1.08:saturation=1.2:brightness=0.02,"
    "unsharp=5:5:1.0:5:5:0.5,"
    "noise=alls=10:allf=t+u,"
    "vignette=angle=PI/4:mode=backward"
)

def find_source_video():
    """Find the first video file in source directory"""
    if not SOURCE_DIR.exists():
        print(f"❌ Source directory not found: {SOURCE_DIR}")
        return None

    for ext in [".mp4", ".mov", ".avi", ".mkv"]:
        videos = list(SOURCE_DIR.glob(f"*{ext}"))
        if videos:
            return videos[0]

    print(f"❌ No video files found in {SOURCE_DIR}")
    return None

def process_video(input_path, output_name, start_time, duration=4):
    """Process a single video with cinematic grading"""
    output_path = OUTPUT_DIR / output_name
    poster_path = OUTPUT_DIR / output_name.replace(".mp4", "-poster.jpg")

    print(f"\n📹 Processing: {output_name}")
    print(f"   Input: {input_path}")
    print(f"   Start: {start_time}s | Duration: {duration}s")

    # FFmpeg command for video processing
    cmd = [
        "ffmpeg",
        "-y",  # Overwrite output
        "-ss", str(start_time),  # Start time
        "-i", str(input_path),
        "-t", str(duration),  # Duration
        "-vf", FILTER_CHAIN,
        "-an",  # No audio
        "-c:v", "libx264",
        "-profile:v", "high",
        "-level:v", "4.2",
        "-preset", "slow",
        "-crf", "24",
        "-maxrate", "1200k",
        "-bufsize", "2400k",
        "-pix_fmt", "yuv420p",
        "-movflags", "+faststart",
        str(output_path)
    ]

    try:
        subprocess.run(cmd, check=True, capture_output=True)
        print(f"   ✅ Video encoded: {output_path.name}")

        # Get file size
        size_mb = output_path.stat().st_size / (1024 * 1024)
        print(f"   📊 Size: {size_mb:.1f}MB")
    except subprocess.CalledProcessError as e:
        print(f"   ❌ Encoding failed: {e.stderr.decode()}")
        return False

    # Extract poster at 1s mark
    print(f"   🖼️ Extracting poster...")
    poster_cmd = [
        "ffmpeg",
        "-y",
        "-ss", "1",
        "-i", str(input_path),
        "-vframes", "1",
        "-vf", "scale=270:480:flags=lanczos",
        "-q:v", "8",
        str(poster_path)
    ]

    try:
        subprocess.run(poster_cmd, check=True, capture_output=True)
        size_kb = poster_path.stat().st_size / 1024
        print(f"   ✅ Poster created: {poster_path.name} ({size_kb:.0f}KB)")
    except subprocess.CalledProcessError as e:
        print(f"   ⚠️ Poster extraction failed: {e.stderr.decode()}")

    return True

def validate_output():
    """Validate generated files with ffprobe"""
    print("\n🔍 Validating output files...")

    video_files = list(OUTPUT_DIR.glob("hero-deck-*.mp4"))
    poster_files = list(OUTPUT_DIR.glob("hero-deck-*-poster.jpg"))

    print(f"\n📊 Summary:")
    print(f"   Videos: {len(video_files)} (expected 6)")
    print(f"   Posters: {len(poster_files)} (expected 6)")

    if len(video_files) == 6 and len(poster_files) == 6:
        print(f"\n✅ All files generated successfully!")

        # Show video specs for first file
        first_video = sorted(video_files)[0]
        probe_cmd = [
            "ffprobe",
            "-v", "error",
            "-select_streams", "v:0",
            "-show_entries", "stream=width,height,duration",
            "-of", "csv=p=0",
            str(first_video)
        ]

        try:
            result = subprocess.run(probe_cmd, capture_output=True, text=True, check=True)
            specs = result.stdout.strip().split(',')
            if len(specs) >= 3:
                width, height, duration = specs[0], specs[1], specs[2]
                print(f"\n📹 Video specs (sample):")
                print(f"   Resolution: {width}×{height}")
                print(f"   Duration: {float(duration):.1f}s")
        except:
            pass

        return True
    else:
        print(f"\n❌ Incomplete output: check source directory and FFmpeg installation")
        return False

def main():
    """Main processing loop"""
    print("=" * 60)
    print("VGLOW Fitness Hero Deck Video Processor")
    print("=" * 60)

    # Find source video
    source_video = find_source_video()
    if not source_video:
        print("\n💡 Tip: Place video files in:", SOURCE_DIR)
        sys.exit(1)

    print(f"\n✅ Found source video: {source_video.name}")
    print(f"   Using this file for all {len(VIDEOS)} clips")

    # Process all videos
    success_count = 0
    for output_name, start_time, label in VIDEOS:
        if process_video(source_video, output_name, start_time):
            success_count += 1

    print(f"\n{'=' * 60}")
    print(f"Processing complete: {success_count}/{len(VIDEOS)} videos")
    print(f"{'=' * 60}")

    # Validate
    if validate_output():
        print("\n🚀 Ready for implementation! Files are in assets/videos/")
        return 0
    else:
        print("\n⚠️  Some files may be missing. Check the errors above.")
        return 1

if __name__ == "__main__":
    sys.exit(main())
