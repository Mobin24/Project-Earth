import { useContent } from '../lib/content';

export default function LogoPreview() {
  const { light, dark } = useContent().pages.logos;
  return (
    <>
      <div className="bg-forest px-8 py-16"><img src={light} alt="Logo on a dark background" className="h-11 w-auto" /></div>
      <div className="bg-paper px-8 py-16"><img src={dark} alt="Logo on a light background" className="h-11 w-auto" /></div>
    </>
  );
}
