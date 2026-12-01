import { getReportLogoDataUrl, setReportLogoDataUrl } from '../../exportFiles/reportLogoHelper.js';
export class ChangeReportLogo {
    constructor() {
        this.dialogContainer = document.getElementById('app-dialogs');
        this.closeDialog = () => {
            if (this.dialogContainer) {
                this.dialogContainer.style.display = 'none';
                this.dialogContainer.innerHTML = '';
            }
        };
        this.showFeedbackModal = (title, message, isSuccess) => {
            if (!this.dialogContainer)
                return;
            this.dialogContainer.style.display = 'block';
            const iconClass = isSuccess ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-xmark';
            const iconColor = isSuccess ? '#10b981' : '#ef4444';
            const iconBg = isSuccess ? 'rgba(16, 185, 129, 0.12)' : 'rgba(239, 68, 68, 0.12)';
            this.dialogContainer.innerHTML = `
      <div class="dialog_content" id="dialog-content">
        <div class="dialog">
          <div class="dialog_container padding_8" style="max-width: 420px; text-align: center; padding: 24px 20px;">
            <div style="width: 56px; height: 56px; border-radius: 50%; background: ${iconBg}; color: ${iconColor}; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px auto; font-size: 26px;">
              <i class="${iconClass}"></i>
            </div>
            <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">${title}</h3>
            <p style="font-size: 13px; color: var(--text-secondary); margin-bottom: 22px; line-height: 1.5;">${message}</p>
            <button class="btn btn_primary" id="feedback-done-btn" style="width: 100%; height: 42px; font-weight: 600;">Aceptar</button>
          </div>
        </div>
      </div>
    `;
            const doneBtn = document.getElementById('feedback-done-btn');
            if (doneBtn) {
                doneBtn.addEventListener('click', () => {
                    this.closeDialog();
                    if (isSuccess) {
                        window.location.reload();
                    }
                });
            }
        };
        this.showConfirmDeleteModal = (onConfirm) => {
            if (!this.dialogContainer)
                return;
            this.dialogContainer.style.display = 'block';
            this.dialogContainer.innerHTML = `
      <div class="dialog_content" id="dialog-content">
        <div class="dialog">
          <div class="dialog_container padding_8" style="max-width: 440px; text-align: center; padding: 24px 20px;">
            <div style="width: 56px; height: 56px; border-radius: 50%; background: rgba(239, 68, 68, 0.12); color: #ef4444; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px auto; font-size: 24px;">
              <i class="fa-solid fa-trash-can"></i>
            </div>
            <h3 style="font-size: 18px; font-weight: 700; color: var(--text-primary); margin-bottom: 8px;">¿Eliminar logotipo?</h3>
            <p style="font-size: 13px; color: var(--text-secondary); margin: 0 0 22px 0; line-height: 1.5;">
              ¿Deseas eliminar el logotipo guardado? Los reportes PDF exportados se generarán sin imagen de cabecera.
            </p>
            <div style="display: flex; gap: 12px; justify-content: center;">
              <button class="btn btn_transparent" id="cancel-confirm-delete-btn" style="flex: 1; height: 42px;">Cancelar</button>
              <button class="btn btn_danger" id="accept-confirm-delete-btn" style="flex: 1; height: 42px; background: #ef4444; border: none; color: #fff; font-weight: 600; display: flex; align-items: center; justify-content: center; gap: 8px;">
                <i class="fa-solid fa-trash-can" id="confirm-delete-icon"></i>
                <span id="confirm-delete-label">Sí, eliminar</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
            const cancelBtn = document.getElementById('cancel-confirm-delete-btn');
            const acceptBtn = document.getElementById('accept-confirm-delete-btn');
            const deleteIcon = document.getElementById('confirm-delete-icon');
            const deleteLabel = document.getElementById('confirm-delete-label');
            if (cancelBtn) {
                cancelBtn.addEventListener('click', () => this.render());
            }
            if (acceptBtn) {
                acceptBtn.addEventListener('click', async () => {
                    acceptBtn.disabled = true;
                    if (cancelBtn)
                        cancelBtn.disabled = true;
                    if (deleteIcon)
                        deleteIcon.className = 'fa-solid fa-spinner fa-spin';
                    if (deleteLabel)
                        deleteLabel.innerText = 'Eliminando...';
                    await onConfirm();
                });
            }
        };
        this.render = async () => {
            const currentLogo = await getReportLogoDataUrl();
            if (!this.dialogContainer)
                return;
            this.dialogContainer.style.display = 'block';
            this.dialogContainer.innerHTML = `
      <div class="dialog_content" id="dialog-content">
        <div class="dialog">
          <div class="dialog_container padding_8" style="max-width: 480px;">
            <div class="dialog_header">
              <h2><i class="fa-solid fa-image" style="margin-right: 8px; color: var(--primary);"></i> Logotipo para Reportes PDF</h2>
            </div>

            <div class="dialog_message padding_8" style="display: flex; flex-direction: column; align-items: center; gap: 16px;">
              <p style="font-size: 13px; color: var(--text-secondary); text-align: center; margin: 0;">
                Sube la imagen que deseas utilizar en la parte superior de los reportes PDF exportados (Guías, Trazabilidad y Auditorías).
              </p>

              <div id="logo-error-banner" style="display: none; width: 100%; background: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.2); color: #ef4444; border-radius: 8px; padding: 10px 14px; font-size: 13px; text-align: center;"></div>

              <div style="background: #ffffff; padding: 12px; border: 1px solid var(--border); border-radius: 10px; display: flex; align-items: center; justify-content: center; min-height: 90px; width: 100%;">
                ${currentLogo ? `<img id="logo-preview-img" src="${currentLogo}" style="max-height: 70px; max-width: 100%; object-fit: contain;">` : `<div id="logo-preview-placeholder" style="color: var(--text-muted); font-size: 13px; font-weight: 500;"><i class="fa-regular fa-image" style="margin-right: 6px;"></i>Sin logotipo configurado (los reportes se generarán sin logo o la que tenga por defecto)</div><img id="logo-preview-img" src="" style="display: none; max-height: 70px; max-width: 100%; object-fit: contain;">`}
              </div>

              <div style="width: 100%;">
                <label style="font-size: 12px; font-weight: 600; color: var(--text-muted); display: block; margin-bottom: 6px;">Seleccionar imagen (PNG o JPG):</label>
                <input type="file" id="logo-file-input" accept="image/png, image/jpeg" class="input_filled" style="width: 100%; padding: 8px;">
              </div>
            </div>

            <div class="dialog_footer" style="display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap;">
              <button class="btn btn_transparent" id="cancel-logo-btn">Cancelar</button>
              ${currentLogo ? `<button class="btn btn_danger" id="reset-logo-btn">Eliminar Logotipo</button>` : ''}
              <button class="btn btn_primary" id="save-logo-btn">Guardar Logotipo</button>
            </div>
          </div>
        </div>
      </div>
    `;
            const previewImg = document.getElementById('logo-preview-img');
            const fileInput = document.getElementById('logo-file-input');
            const cancelBtn = document.getElementById('cancel-logo-btn');
            const resetBtn = document.getElementById('reset-logo-btn');
            const saveBtn = document.getElementById('save-logo-btn');
            const errorBanner = document.getElementById('logo-error-banner');
            const showInlineError = (msg) => {
                if (errorBanner) {
                    errorBanner.innerText = msg;
                    errorBanner.style.display = 'block';
                }
            };
            const hideInlineError = () => {
                if (errorBanner) {
                    errorBanner.style.display = 'none';
                }
            };
            let selectedBase64 = null;
            if (fileInput) {
                fileInput.addEventListener('change', (e) => {
                    hideInlineError();
                    const file = e.target.files?.[0];
                    if (file) {
                        if (file.size > 2 * 1024 * 1024) {
                            showInlineError('La imagen no puede pesar más de 2MB.');
                            fileInput.value = '';
                            return;
                        }
                        const reader = new FileReader();
                        reader.onload = (event) => {
                            if (event.target?.result && previewImg) {
                                selectedBase64 = event.target.result;
                                previewImg.src = selectedBase64;
                                previewImg.style.display = 'block';
                                const placeholder = document.getElementById('logo-preview-placeholder');
                                if (placeholder)
                                    placeholder.style.display = 'none';
                            }
                        };
                        reader.readAsDataURL(file);
                    }
                });
            }
            if (cancelBtn) {
                cancelBtn.addEventListener('click', () => this.closeDialog());
            }
            if (resetBtn) {
                resetBtn.addEventListener('click', () => {
                    this.showConfirmDeleteModal(async () => {
                        const ok = await setReportLogoDataUrl(null);
                        if (ok) {
                            this.showFeedbackModal('Logotipo eliminado', 'El logotipo ha sido eliminado correctamente. Los reportes se generarán sin imagen o la que tenga por defecto.', true);
                        }
                        else {
                            this.showFeedbackModal('Error', 'No se pudo eliminar el logotipo. Por favor reintente.', false);
                        }
                    });
                });
            }
            if (saveBtn) {
                saveBtn.addEventListener('click', async () => {
                    if (!selectedBase64) {
                        showInlineError('Por favor selecciona una imagen para guardar.');
                        return;
                    }
                    hideInlineError();
                    saveBtn.innerText = 'Guardando...';
                    saveBtn.setAttribute('disabled', 'true');
                    const ok = await setReportLogoDataUrl(selectedBase64);
                    if (ok) {
                        this.showFeedbackModal('Logotipo guardado', 'El logotipo ha sido guardado exitosamente.', true);
                    }
                    else {
                        this.showFeedbackModal('Error', 'Error al guardar el logotipo. Por favor reintente.', false);
                    }
                });
            }
        };
    }
}
