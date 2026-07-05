export type HomeMusicTrack = {
  title: string;
  artist: string;
  kind: "纯音乐";
  mood: string;
  durationLabel: string;
  src: string;
};

export const homeMusicTracks: HomeMusicTrack[] = [
  {
    title: "Summer",
    artist: "Instrumental",
    kind: "纯音乐",
    mood: "清澈、明亮、适合首页旅行影像开场",
    durationLabel: "Pure Music",
    src: "/audio/summer.mp3"
  },
  {
    title: "A Little Story",
    artist: "Instrumental",
    kind: "纯音乐",
    mood: "轻柔、叙事感、适合城市街景与人文段落",
    durationLabel: "Pure Music",
    src: "/audio/a-little-story.mp3"
  }
];

export const homeMusicPlayerConfig = {
  autoPlay: true,
  placement: "top-right-floating",
  variant: "compact",
  defaultTrackTitle: "A Little Story"
} as const;

export const defaultHomeMusicTrackIndex = Math.max(
  0,
  homeMusicTracks.findIndex((track) => track.title === homeMusicPlayerConfig.defaultTrackTitle)
);

export const defaultHomeMusicTrack = homeMusicTracks[defaultHomeMusicTrackIndex];
