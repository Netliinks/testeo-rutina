import { getReportLogo, saveReportLogo } from "../endpoints.js";
import { Config } from "../Configs.js";

const cachedLogos = new Map();
const logoInfoCache = new Map();

const getActiveBusinessId = () => {
    const businessId = Config?.currentUser?.business?.id;
    if (!businessId || businessId === 'null' || businessId === 'undefined') {
        throw new Error('No se encuentra la empresa activa para el logotipo.');
    }
    return businessId;
};

const logoStorageKey = (businessId) => `custom_report_logo_${businessId}`;
const normalizeReportLogo = (logoDataUrl) => new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
        const sourceWidth = image.naturalWidth || image.width;
        const sourceHeight = image.naturalHeight || image.height;
        if (!sourceWidth || !sourceHeight) {
            resolve(logoDataUrl);
            return;
        }
        // El logo ocupa solo 40 x 8 mm en el PDF. Esta resolución conserva un
        // borde nítido en impresión, pero evita incrustar el PNG original completo.
        const scale = Math.min(1, 720 / sourceWidth, 240 / sourceHeight);
        const width = Math.max(1, Math.round(sourceWidth * scale));
        const height = Math.max(1, Math.round(sourceHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');
        if (!context) {
            resolve(logoDataUrl);
            return;
        }
        // El encabezado es blanco; esto conserva los PNG transparentes al
        // convertirlos a un JPEG mucho más liviano.
        context.fillStyle = '#ffffff';
        context.fillRect(0, 0, width, height);
        context.drawImage(image, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.50));
    };
    image.onerror = () => resolve(logoDataUrl);
    image.src = logoDataUrl;
});
export const getReportLogoDataUrl = async (businessId = getActiveBusinessId()) => {
    if (cachedLogos.has(businessId)) {
        return cachedLogos.get(businessId);
    }
    // Eliminado el chequeo prioritario de localStorage para evitar logos desactualizados
    // y asegurar que siempre se consulte el logo más reciente del servidor al iniciar sesión.
    try {
        const res = await getReportLogo(businessId);
        if (res && res.logo && typeof res.logo === 'string' && res.logo.startsWith('data:image')) {
            const logoStr = res.logo;
            const normalizedLogo = await normalizeReportLogo(logoStr);
            cachedLogos.set(businessId, normalizedLogo);
            localStorage.setItem(logoStorageKey(businessId), normalizedLogo);
            return normalizedLogo;
        }
    }
    catch (e) {
        console.warn('Error al obtener logotipo personalizado:', e);
    }
    return '';
};
export const setReportLogoDataUrl = async (logoDataUrl, businessId = getActiveBusinessId()) => {
    try {
        if (!logoDataUrl) {
            localStorage.removeItem(logoStorageKey(businessId));
            cachedLogos.delete(businessId);
            await saveReportLogo('DELETE', businessId);
        }
        else {
            localStorage.setItem(logoStorageKey(businessId), logoDataUrl);
            cachedLogos.set(businessId, logoDataUrl);
            await saveReportLogo(logoDataUrl, businessId);
        }
        return true;
    }
    catch (e) {
        console.error('Error al guardar logotipo:', e);
        return false;
    }
};

export const getReportLogoInfo = async (businessId = getActiveBusinessId()) => {
    const reportLogoUrl = await getReportLogoDataUrl(businessId);
    if (!reportLogoUrl || !reportLogoUrl.trim()) return null;
    if (logoInfoCache.has(reportLogoUrl)) {
        return logoInfoCache.get(reportLogoUrl);
    }
    return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
            const info = {
                url: reportLogoUrl,
                width: img.naturalWidth || img.width || 1,
                height: img.naturalHeight || img.height || 1,
                format: reportLogoUrl.startsWith("data:image/jpeg") ? "JPEG" : "PNG"
            };
            logoInfoCache.set(reportLogoUrl, info);
            resolve(info);
        };
        img.onerror = () => resolve(null);
        img.src = reportLogoUrl;
    });
};

export const drawReportLogo = (doc, logoInfo, x, y, maxW, maxH) => {
    if (!doc || !logoInfo || !logoInfo.url) return;
    try {
        const scale = Math.min(maxW / logoInfo.width, maxH / logoInfo.height);
        const drawW = logoInfo.width * scale;
        const drawH = logoInfo.height * scale;
        const offsetY = y + (maxH - drawH) / 2;
        doc.addImage(logoInfo.url, logoInfo.format, x, offsetY, drawW, drawH);
    } catch (e) {
        console.warn("Error insertando logotipo proporcional en PDF:", e);
    }
};

export const applyReportLogo = async (doc, x = 14, y = 11, maxW = 40, maxH = 8) => {
    try {
        const logoInfo = await getReportLogoInfo();
        if (logoInfo) {
            drawReportLogo(doc, logoInfo, x, y, maxW, maxH);
        }
    } catch (e) {
        console.warn("Error agregando logotipo del reporte:", e);
    }
};
