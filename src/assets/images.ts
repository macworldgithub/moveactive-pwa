import curatedStudioImg from './curated-studio.svg';
import studioReformerImg from './studio-reformer.svg';
import studioBreathImg from './studio-breath.svg';

const photos = import.meta.glob<string>('./*.{jpg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export function photo(name: string, fallback: string): string {
  return photos['./' + name] ?? fallback;
}

export const ASSETS = {
  curatedStudio: photo('studio.jpg', curatedStudioImg),
  formAndFeeling: photo('instructor.jpg', curatedStudioImg),
  studioReformer: photo('reformer-class.jpg', studioReformerImg),
  studioBreath: photo('mat-lifestyle.jpg', studioBreathImg),
};
