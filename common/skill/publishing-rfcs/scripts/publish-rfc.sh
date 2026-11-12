#!/bin/sh
set -eu

n=$(echo "$1" | sed 's/^0*//')
repo=$2
video=
if [ -n "${3:-}" ]; then
  video=$(cd "$(dirname "$3")" && pwd)/$(basename "$3")
fi
catalog=${LENS_CATALOG:-$HOME/Repos/operations/lenses-catalog/github}

# The RFC number keeps the padding of the file name: 001 in one repo, 0001 in another.
rfc=$(ls rfcs/*.md 2>/dev/null | awk -F/ -v n="$n" '{ split($2, p, "-"); if (p[1] + 0 == n) { print; exit } }')
[ -n "$rfc" ] || { echo "no RFC $n in $PWD/rfcs" >&2; exit 1; }
base=$(basename "$rfc" .md)
num=${base%%-*}
[ -z "$video" ] || [ -f "$video" ] || { echo "no video at $video" >&2; exit 1; }

# Some H1s already start with "RFC: ", which would double up with the "RFC <num>: " prefix.
title="RFC $num: $(sed -n 's/^# //p' "$rfc" | head -1 | sed 's/^RFC[^:]*: *//')"
existing=$(gh issue list -R "$repo" --state all --search "\"RFC $num:\" in:title" --json number,title \
  --jq ".[] | select(.title | startswith(\"RFC $num:\")) | .number" | head -1)

work=$(mktemp -d)
# Body: the RFC without its frontmatter, H1 and leading **Key:** metadata lines.
# An intro with no heading gets "## Abstract", so every issue opens with it.
awk 'NR==1 && /^---$/ {fm=1; next} fm && /^---$/ {fm=0; next} !fm' "$rfc" \
  | sed '/./,$!d' | sed '1{/^# /d;}' \
  | awk '!body && (/^\*\*[^*]+:\*\*/ || /^$/) { next } { body=1; print }' > "$work/rfc.md"
if grep -q '^## Abstract' "$work/rfc.md"; then
  cp "$work/rfc.md" "$work/body.md"
else
  { printf '## Abstract\n\n'; cat "$work/rfc.md"; } > "$work/body.md"
fi

if [ -n "$video" ]; then
  # The video's transcript, collapsed under the video, so agents working from the
  # issue can read it. Footnotes are inlined: GitHub would render them at the very
  # bottom of the issue.
  transcript=${video%.*}.md
  [ -f "$transcript" ] || transcript=.explainers/rfcs/$base.md
  : > "$work/transcript.md"
  if [ -f "$transcript" ]; then
    { printf '<details>\n<summary>Video transcript</summary>\n\n'
      sed '1{/^# /d;}' "$transcript" | sed '/^Narration for /d' \
        | perl -0777 -pe 'my %n; s/^\[\^(\w+)\]:[ \t]*(.*)\n?/$n{$1}=$2; ""/gme; s/\[\^(\w+)\]/exists $n{$1} ? " ($n{$1})" : $&/ge; s/\s+\z/\n/' \
        | sed '/./,$!d'
      printf '\n</details>\n'; } > "$work/transcript.md"
  fi

  # GitHub caps free-plan video attachments at 10 MB: two-pass encode to ~9.5 MB at 720p.
  duration=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$video")
  vkbps=$(awk -v d="$duration" 'BEGIN { printf "%d", 9.5 * 8 * 1024 * 1024 / 1000 / d - 48 - 8 }')
  (cd "$work" && ffmpeg -y -v error -i "$video" -vf scale=1280:-2 -c:v libx264 -preset slow \
    -b:v "${vkbps}k" -pass 1 -an -f mp4 /dev/null \
    && ffmpeg -y -v error -i "$video" -vf scale=1280:-2 -c:v libx264 -preset slow \
    -b:v "${vkbps}k" -pass 2 -c:a aac -b:a 48k -ac 1 -movflags +faststart "$base.mp4")
fi

# A rerun rewrites the existing issue, so an issue left without its video can be repaired.
if [ -n "$existing" ]; then
  issue=$existing
  url=https://github.com/$repo/issues/$issue
  gh issue edit "$issue" -R "$repo" --title "$title" --body-file "$work/body.md" >/dev/null
  echo "updating $url" >&2
else
  url=$(gh issue create -R "$repo" --title "$title" --label enhancement --body-file "$work/body.md")
  issue=${url##*/}
  echo "created $url" >&2
fi

if [ -z "$video" ]; then
  rm -rf "$work"
  echo "$url"
  exit 0
fi

echo "compressed video: $work/$base.mp4" >&2

result=$(lens call github/issue-attachment --catalog "$catalog" --allow-writes --timeout-ms 300000 \
  --params "{\"owner\":\"${repo%/*}\",\"repo\":\"${repo#*/}\",\"issue\":$issue,\"path\":\"$work/$base.mp4\"}")
asset=$(printf '%s' "$result" | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s);if(r.kind!=="value"){console.error(s);process.exit(1)}console.log(r.value.url)})')

# The video and its transcript go after the Abstract, before the next section.
awk -v asset="$asset" -v transcript="$work/transcript.md" '
  /^## / && seen && !done {
    print asset; print ""
    while ((getline line < transcript) > 0) print line
    print ""; done=1
  }
  /^## Abstract/ { seen=1 }
  { print }
' "$work/body.md" > "$work/body-with-video.md"
gh issue edit "$issue" -R "$repo" --body-file "$work/body-with-video.md" >/dev/null
rm -rf "$work"
echo "$url"
