export type PhrasePart = { text: string; mark?: boolean };

export type VerbStep = {
  status: string;
  image?: string;
  video?: string;
  poster?: string;
  parts?: PhrasePart[];
  sub?: string;
  en?: string;
  ref?: string;
  audio: string;
  times: number;
};

export type VerbCard = {
  id: string;
  steps: VerbStep[];
};

const touch = "/vocab/clips/naga-qal.mp4?v=2";
const touchPoster = "/vocab/clips/naga-qal.jpg?v=2";
const reach = "/vocab/clips/naga-hi.mp4";
const reachPoster = "/vocab/clips/naga-hi.jpg";
const unclean = "/vocab/clips/tame.mp4?v=2";
const uncleanPoster = "/vocab/clips/tame.jpg?v=2";

export const CHAPTER_20: VerbCard[] = [
  {
    id: "naga",
    steps: [
      {
        status: "Clip · saying the root",
        video: touch,
        poster: touchPoster,
        audio: "/vocab/audio/naga.mp3",
        times: 1,
      },
      {
        status: "Root",
        video: touch,
        poster: touchPoster,
        parts: [{ text: "נָגַע" }],
        sub: "Qal · he touched",
        audio: "/vocab/audio/naga.mp3",
        times: 2,
      },
      {
        status: "Qal in the text",
        video: touch,
        poster: touchPoster,
        parts: [{ text: "וַיִּגַּע", mark: true }, { text: " בְּכַף־יְרֵכוֹ" }],
        en: "and he touched the socket of his hip",
        ref: "Gen 32:26",
        audio: "/vocab/audio/naga-qal.mp3",
        times: 1,
      },
      {
        status: "Clip · Hiphil",
        video: reach,
        poster: reachPoster,
        sub: "to touch, reach",
        audio: "/vocab/audio/naga-hi.mp3",
        times: 1,
      },
      {
        status: "Hiphil in the text",
        video: reach,
        poster: reachPoster,
        parts: [{ text: "וַיַּגַּע", mark: true }, { text: " עַל־פִּי" }],
        sub: "Hiphil · to touch, reach",
        en: "and he touched it to my mouth",
        ref: "Isa 6:7",
        audio: "/vocab/audio/naga-hi-phrase.mp3",
        times: 1,
      },
    ],
  },
  {
    id: "tame",
    steps: [
      {
        status: "Clip · saying the root",
        video: unclean,
        poster: uncleanPoster,
        audio: "/vocab/audio/tame.mp3",
        times: 1,
      },
      {
        status: "Root",
        video: unclean,
        poster: uncleanPoster,
        parts: [{ text: "טָמֵא" }],
        sub: "Qal · he was unclean",
        audio: "/vocab/audio/tame.mp3",
        times: 2,
      },
      {
        status: "Qal in the text",
        video: unclean,
        poster: uncleanPoster,
        parts: [{ text: "יִטְמָא", mark: true }, { text: " עַד־הָעָרֶב" }],
        en: "he shall be unclean until evening",
        ref: "Lev 11:27",
        audio: "/vocab/audio/tame-phrase.mp3",
        times: 1,
      },
    ],
  },
];
