import html2pdf from 'html2pdf.js';

export const downloadResumePDF = () => {
  const element = document.getElementById('resume-content');
  
  const opt = {
    margin: 10,
    filename: 'Your_Name_Resume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
  };
  
  html2pdf().set(opt).from(element).save();
};

export const downloadResumeDocx = () => {
  // For DOCX, we'll use a different approach
  // This is a placeholder - you can integrate with docx library
  alert('DOCX download will open in a separate window');
};
