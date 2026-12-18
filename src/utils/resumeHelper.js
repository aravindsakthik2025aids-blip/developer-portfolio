/**
 * Safely checks whether public/resume.pdf exists before triggering download.
 * Avoids Vite SPA HTML fallback masquerading as a PDF file.
 */
export async function downloadResumeIfAvailable(resumePath = '/resume.pdf') {
  try {
    const response = await fetch(resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || contentType.includes('text/html')) {
      return {
        ok: false,
        message:
          'Resume file not supplied yet. Add your PDF to public/resume.pdf to activate instant download.',
      };
    }

    const link = document.createElement('a');
    link.href = resumePath;
    link.download = 'Aravind-Sakthi-K-Resume.pdf';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    return { ok: true, message: 'Downloading resume PDF...' };
  } catch {
    return {
      ok: false,
      message: 'Unable to check resume availability right now. Verify public/resume.pdf.',
    };
  }
}
