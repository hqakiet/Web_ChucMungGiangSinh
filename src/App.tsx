import { useEffect } from 'react';
import { appMarkup } from './appMarkup';
import { appStyles, letterStyles } from './styles';
import { initLegacyApp } from './legacyApp';

export default function App() {
  useEffect(() => {
    initLegacyApp();
  }, []);

  return (
    <>
      <style>{appStyles}</style>
      <style>{letterStyles}</style>
      <div dangerouslySetInnerHTML={{ __html: appMarkup }} />
    </>
  );
}
