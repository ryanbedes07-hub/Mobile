import React from 'react';
import sermonImg from '../../assets/sermon.png';
import crossIcon from '../../assets/cross.png';

const styles = {
  container: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    background: 'linear-gradient(180deg,#cfeefc 0%, #dff4ff 45%, #e6f6ff 100%)',
    minHeight: '100vh',
    padding: 20,
    boxSizing: 'border-box',
    display: 'flex',
    justifyContent: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 420,
    background: '#d8f0ff',
    borderRadius: 12,
    padding: 16,
    boxShadow: '0 6px 18px rgba(0,0,0,0.08)',
    position: 'relative',
    overflow: 'hidden',
  },
  headerRow: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
  },
  titleWrap: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    lineHeight: 1.05,
    margin: 0,
    color: '#000000',
    fontWeight: 600,
  },
  crossIcon: {
    width: 36,
    height: 36,
    objectFit: 'contain',
    marginLeft: 8,
  },
  imageWrap: {
    marginTop: 12,
    border: '4px solid #cbdff0',
    borderRadius: 6,
    overflow: 'hidden',
    background: '#fff',
  },
  sermonImage: {
    display: 'block',
    width: '100%',
    height: 'auto',
  },
  content: {
    marginTop: 14,
    background: 'rgba(255,255,255,0.25)',
    padding: 12,
    borderRadius: 6,
    color: '#0b2b3a',
    fontSize: 14,
    lineHeight: 1.45,
  },
  sermonTitle: {
    fontWeight: 700,
    marginBottom: 6,
  },
  scripture: {
    fontStyle: 'italic',
    marginBottom: 10,
    color: '#083147',
  },
  pointTitle: {
    fontWeight: 700,
    marginTop: 10,
    marginBottom: 6,
  },
  pointText: {
    margin: '6px 0',
  },
  footerBar: {
    height: 6,
    width: '70%',
    background: '#0b2b3a',
    borderRadius: 999,
    margin: '14px auto 6px',
    opacity: 0.9,
  },
};

const SermonPanel = () => {
  return (
    <div style={styles.container}>
      <div style={styles.panel}>
        <div style={styles.headerRow}>
          <div style={styles.titleWrap}>
            <h1 style={styles.title}>Church Pastor’s{"\n"}sermon</h1>
          </div>
          <img src={crossIcon} alt="cross icon" style={styles.crossIcon} />
        </div>

        <div style={styles.imageWrap}>
          <img src={sermonImg} alt="Pastor preaching" style={styles.sermonImage} />
        </div>

        <div style={styles.content}>
          <div style={styles.sermonTitle}>Sermon Title: "The Strength of Joy"</div>
          <div style={styles.scripture}>Scripture: Nehemiah 8:10 — “Do not grieve, for the joy of the Lord is your strength.”</div>

          <div style={styles.pointTitle}>Point 1: Joy is Not the Absence of Trouble</div>
          <div style={styles.pointText}>
            Some people think joy means you’re always smiling, never struggling, and that everything is always perfect. But real joy doesn’t deny pain — it overcomes it.
          </div>
          <div style={styles.pointText}>
            Paul wrote from prison, “Rejoice in the Lord always. I will say it again: Rejoice!” (Philippians 4:4).
          </div>

          <div style={styles.pointTitle}>Point 2: Joy is a Choice and a Discipline</div>
          <div style={styles.pointText}>Joy doesn’t just fall on us. It’s something we choose. Every day.</div>
          <div style={styles.pointText}>We choose gratitude over grumbling. We choose praise over panic.</div>
        </div>

        <div style={styles.footerBar} />
      </div>
    </div>
  );
};

export default SermonPanel;