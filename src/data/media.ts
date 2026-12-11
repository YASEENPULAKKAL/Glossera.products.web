const scenes: Record<string, string> = {
  wash: '/images/wash.svg',
  detail: '/images/detail.svg',
  reveal: '/images/reveal.svg',
  exterior: '/images/exterior.svg',
  interior: '/images/interior.svg',
  essentials: '/images/essentials.svg',
};

export function sceneUrl(scene: string) {
  return scenes[scene] || scenes.reveal;
}
