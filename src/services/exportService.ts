import pptxgen from 'pptxgenjs';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { DeckData } from '../types';

export const exportToPPTX = async (deck: DeckData) => {
  const pres = new pptxgen();
  pres.title = deck.settings.title || 'Presentation';
  pres.layout = 'LAYOUT_16x9';

  let bgColor = 'FFFFFF';
  let textColor = '18181B';
  let titleColor = '18181B';

  switch (deck.settings.style) {
    case 'minimal':
      bgColor = 'FFFFFF';
      textColor = '3F3F46';
      titleColor = '18181B';
      break;
    case 'corporate':
      bgColor = 'F8FAFC';
      textColor = '334155';
      titleColor = '0F172A';
      break;
    case 'playful':
      bgColor = 'FFFBEB';
      textColor = '92400E';
      titleColor = '78350F';
      break;
    case 'bold':
      bgColor = '18181B';
      textColor = 'D4D4D8';
      titleColor = 'FFFFFF';
      break;
    case 'data-heavy':
      bgColor = 'FAFAFA';
      textColor = '3F3F46';
      titleColor = '27272A';
      break;
  }

  deck.slides.forEach((slideData) => {
    const slide = pres.addSlide();
    slide.background = { color: bgColor };

    // Clean up markdown for PPTX (basic strip)
    const cleanContent = slideData.content.replace(/[*_#]/g, '').trim();

    if (slideData.layout === 'title') {
      slide.addText(slideData.title, {
        x: '10%', y: '30%', w: '80%', h: 1.5,
        fontSize: 44, bold: true, color: titleColor, align: 'center'
      });
      slide.addText(cleanContent, {
        x: '15%', y: '50%', w: '70%', h: 2,
        fontSize: 24, color: textColor, align: 'center'
      });
    } else if (slideData.layout === 'section-divider') {
      slide.addText(slideData.title, {
        x: '10%', y: '40%', w: '80%', h: 1.5,
        fontSize: 40, bold: true, color: titleColor, align: 'left'
      });
    } else if (slideData.layout === 'two-column') {
      slide.addText(slideData.title, {
        x: '5%', y: '5%', w: '90%', h: 1,
        fontSize: 32, bold: true, color: titleColor
      });
      slide.addText(cleanContent, {
        x: '5%', y: '20%', w: '42%', h: '70%',
        fontSize: 18, color: textColor, valign: 'top'
      });
      if (slideData.visual?.url) {
        slide.addImage({
          path: slideData.visual.url,
          x: '50%', y: '20%', w: '45%', h: '70%',
          sizing: { type: 'contain', w: '45%', h: '70%' }
        });
      }
    } else if (slideData.layout === 'image-focus') {
      if (slideData.visual?.url) {
        slide.addImage({
          path: slideData.visual.url,
          x: 0, y: 0, w: '100%', h: '100%',
          sizing: { type: 'cover', w: '100%', h: '100%' }
        });
      }
      slide.addShape(pres.ShapeType.rect, {
        x: 0, y: '65%', w: '100%', h: '35%', fill: { color: '000000', transparency: 20 }
      });
      slide.addText(slideData.title, {
        x: '5%', y: '70%', w: '90%', h: 0.8,
        fontSize: 32, bold: true, color: 'FFFFFF'
      });
      slide.addText(cleanContent, {
        x: '5%', y: '80%', w: '90%', h: 1.5,
        fontSize: 18, color: 'E4E4E7', valign: 'top'
      });
    } else {
      // title-content
      slide.addText(slideData.title, {
        x: '5%', y: '5%', w: '90%', h: 1,
        fontSize: 32, bold: true, color: titleColor
      });
      
      if (slideData.visual?.url) {
        slide.addText(cleanContent, {
          x: '5%', y: '20%', w: '90%', h: '35%',
          fontSize: 18, color: textColor, valign: 'top'
        });
        slide.addImage({
          path: slideData.visual.url,
          x: '5%', y: '60%', w: '90%', h: '35%',
          sizing: { type: 'contain', w: '90%', h: '35%' }
        });
      } else {
        slide.addText(cleanContent, {
          x: '5%', y: '20%', w: '90%', h: '75%',
          fontSize: 18, color: textColor, valign: 'top'
        });
      }
    }

    if (slideData.speakerNotes) {
      slide.addNotes(slideData.speakerNotes);
    }
  });

  await pres.writeFile({ fileName: `${deck.settings.title || 'presentation'}.pptx` });
};

export const exportToPDF = async (deck: DeckData, filename: string) => {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'px',
    format: [1920, 1080]
  });

  for (let i = 0; i < deck.slides.length; i++) {
    const element = document.getElementById(`pdf-slide-${i}`);
    if (!element) continue;

    const canvas = await html2canvas(element, {
      scale: 1,
      useCORS: true,
      logging: false,
      backgroundColor: null,
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.95);
    
    if (i > 0) {
      pdf.addPage([1920, 1080], 'landscape');
    }
    
    pdf.addImage(imgData, 'JPEG', 0, 0, 1920, 1080);
  }

  pdf.save(`${filename}.pdf`);
};
