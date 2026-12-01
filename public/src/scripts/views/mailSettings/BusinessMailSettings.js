import { getBusinessMailConfiguration, saveBusinessMailConfiguration, testBusinessMailConfiguration } from "../../endpoints.js";

const valueOf = (id) => document.getElementById(id).value.trim();

export class BusinessMailSettings {
    constructor() {
        this.datatableContainer = document.getElementById("datatable-container");
    }

    async render() {
        this.datatableContainer.innerHTML = `
      <div class="business-mail-page">
        <header class="business-mail-header">
          <div class="business-mail-header__icon" aria-hidden="true"><i class="fa-solid fa-envelope-circle-check"></i></div>
          <div>
            <p class="business-mail-header__eyebrow">CONFIGURACIÓN DE NOTIFICACIONES</p>
            <h1>Correo de empresa</h1>
            <p>Configure la cuenta desde la que su empresa enviará los correos.</p>
          </div>
        </header>

        <div class="business-mail-layout">
          <form id="business-mail-form" class="business-mail-form" novalidate>
            <div id="business-mail-status" class="business-mail-status is-loading" role="status">
              <i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i>
              <span>Cargando configuración de correo...</span>
            </div>

            <section class="business-mail-section" aria-labelledby="mail-account-title">
              <div class="business-mail-section__heading">
                <div class="business-mail-section__icon"><i class="fa-solid fa-paper-plane"></i></div>
                <div><h2 id="mail-account-title">Cuenta de envío</h2><p>Esta cuenta será la remitente de los correos de la empresa.</p></div>
              </div>
              <div class="business-mail-field">
                <label for="mail-from-address">Correo de envío</label>
                <input id="mail-from-address" type="email" maxlength="255" required placeholder="reportes@empresa.com" autocomplete="email">
                <p class="business-mail-field__hint"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> El nombre visible se toma automáticamente del nombre de la empresa.</p>
              </div>
            </section>

            <section class="business-mail-section" aria-labelledby="mail-server-title">
              <div class="business-mail-section__heading">
                <div class="business-mail-section__icon"><i class="fa-solid fa-server"></i></div>
                <div><h2 id="mail-server-title">Servidor SMTP</h2><p>Datos de conexión proporcionados por el servicio de correo de su empresa.</p></div>
              </div>
              <div class="business-mail-fields">
                <div class="business-mail-field business-mail-field--wide">
                  <label for="mail-smtp-host">Servidor SMTP</label>
                  <input id="mail-smtp-host" maxlength="255" required placeholder="smtp.office365.com" autocomplete="off">
                </div>
                <div class="business-mail-field">
                  <label for="mail-smtp-security">Seguridad de conexión</label>
                  <select id="mail-smtp-security" required>
                    <option value="STARTTLS">STARTTLS — recomendado (normalmente 587)</option>
                    <option value="SSL_TLS">SSL/TLS implícito (normalmente 465)</option>
                  </select>
                  <p class="business-mail-field__hint"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> Elija el modo indicado por su proveedor de correo.</p>
                </div>
                <div class="business-mail-field">
                  <label for="mail-smtp-port">Puerto SMTP</label>
                  <input id="mail-smtp-port" type="number" min="1" max="65535" required value="587" inputmode="numeric">
                </div>
                <div class="business-mail-field">
                  <label for="mail-smtp-user">Usuario SMTP</label>
                  <input id="mail-smtp-user" type="email" maxlength="255" required placeholder="reportes@empresa.com" autocomplete="username">
                  <p class="business-mail-field__hint"><i class="fa-solid fa-circle-info" aria-hidden="true"></i> Normalmente es el mismo correo de envío.</p>
                </div>
              </div>
            </section>

            <section class="business-mail-section" aria-labelledby="mail-security-title">
              <div class="business-mail-section__heading">
                <div class="business-mail-section__icon"><i class="fa-solid fa-lock"></i></div>
                <div><h2 id="mail-security-title">Acceso seguro</h2><p>La contraseña se cifra en el servidor y nunca vuelve a mostrarse.</p></div>
              </div>
              <div class="business-mail-field">
                <label for="mail-smtp-password">Contraseña SMTP o contraseña de aplicación</label>
                <input id="mail-smtp-password" type="password" maxlength="512" autocomplete="new-password" placeholder="Ingrese la contraseña SMTP o una contraseña de aplicación">
                <p class="business-mail-field__hint"><i class="fa-solid fa-shield-halved" aria-hidden="true"></i> Para Gmail use una contraseña de aplicación; no use la contraseña normal de la cuenta.</p>
              </div>
            </section>

            <footer class="business-mail-actions">
              <button class="btn btn_primary btn_wicon" type="submit" id="business-mail-save"><i class="fa-solid fa-floppy-disk"></i>Guardar configuración</button>
              <button class="btn btn_secondary btn_wicon" type="button" id="business-mail-test"><i class="fa-solid fa-paper-plane"></i>Probar conexión</button>
              <span>Los correos no se enviarán hasta que la prueba sea exitosa.</span>
            </footer>
          </form>

          <aside class="business-mail-help" aria-label="Información de seguridad">
            <div class="business-mail-help__icon"><i class="fa-solid fa-shield-halved"></i></div>
            <h2>Antes de activar</h2>
            <p>Guarde la cuenta y pruebe la conexión. La prueba se enviará al mismo correo de envío configurado.</p>
            <ul>
              <li><i class="fa-solid fa-check"></i> Cada empresa usa solo su propia cuenta SMTP.</li>
              <li><i class="fa-solid fa-check"></i> La contraseña permanece cifrada de forma segura.</li>
            </ul>
          </aside>
        </div>
      </div>`;

        const form = document.getElementById("business-mail-form");
        const status = document.getElementById("business-mail-status");
        const saveButton = document.getElementById("business-mail-save");
        const testButton = document.getElementById("business-mail-test");
        const fromAddressInput = document.getElementById("mail-from-address");
        const smtpUserInput = document.getElementById("mail-smtp-user");
        const smtpSecurityInput = document.getElementById("mail-smtp-security");
        const smtpPortInput = document.getElementById("mail-smtp-port");

        fromAddressInput.addEventListener("input", () => {
            if (!smtpUserInput.value.trim())
                smtpUserInput.value = fromAddressInput.value.trim();
        });

        let previousSecurity = smtpSecurityInput.value;
        const standardPortFor = (security) => security === "SSL_TLS" ? "465" : "587";
        smtpSecurityInput.addEventListener("change", () => {
            if (!smtpPortInput.value || smtpPortInput.value === standardPortFor(previousSecurity)) {
                smtpPortInput.value = standardPortFor(smtpSecurityInput.value);
            }
            previousSecurity = smtpSecurityInput.value;
        });

        const setStatus = (message, state) => {
            status.className = `business-mail-status is-${state}`;
            const icon = state === "verified" ? "fa-circle-check" : state === "error" ? "fa-circle-exclamation" : state === "loading" ? "fa-circle-notch fa-spin" : "fa-circle-info";
            status.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span></span>`;
            status.querySelector("span").textContent = message;
        };

        const renderStatus = (configuration) => {
            const verified = configuration.verified === true;
            setStatus(!configuration.configured
                ? "Debe agregar la configuración de correo antes de enviar correos."
                : verified
                    ? "Configuración verificada y activa."
                    : configuration.lastTestMessage || "Configuración pendiente de prueba. Los correos no se enviarán hasta verificarla.", verified ? "verified" : "ready");
        };

        const fill = (configuration) => {
            document.getElementById("mail-from-address").value = configuration.fromAddress ?? "";
            document.getElementById("mail-smtp-host").value = configuration.smtpHost ?? "";
            document.getElementById("mail-smtp-port").value = String(configuration.smtpPort ?? 587);
            document.getElementById("mail-smtp-user").value = configuration.smtpUsername ?? configuration.fromAddress ?? "";
            smtpSecurityInput.value = configuration.smtpSecurity ?? "STARTTLS";
            previousSecurity = smtpSecurityInput.value;
            document.getElementById("mail-smtp-password").placeholder = configuration.passwordConfigured
                ? "Deje vacío para conservar la contraseña existente"
                : "Ingrese una contraseña SMTP o contraseña de aplicación";
            renderStatus(configuration);
        };

        try {
            fill(await getBusinessMailConfiguration());
        }
        catch (error) {
            setStatus("No se pudo cargar la configuración de correo.", "error");
            console.error("Error loading business mail configuration:", error);
        }

        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            if (!form.reportValidity())
                return;

            saveButton.disabled = true;
            testButton.disabled = true;
            try {
                const password = valueOf("mail-smtp-password");
                const configuration = await saveBusinessMailConfiguration({
                    fromAddress: valueOf("mail-from-address"),
                    smtpHost: valueOf("mail-smtp-host"),
                    smtpPort: Number(valueOf("mail-smtp-port")),
                    smtpUsername: valueOf("mail-smtp-user"),
                    smtpSecurity: smtpSecurityInput.value,
                    ...(password ? { smtpPassword: password } : {})
                });
                document.getElementById("mail-smtp-password").value = "";
                fill(configuration);
                window.alert("Configuración guardada. Pruebe la conexión antes de enviar correos.");
            }
            catch (error) {
                console.error("Error saving business mail configuration:", error);
                window.alert("No se pudo guardar la configuración. Revise los datos SMTP e intente nuevamente.");
            }
            finally {
                saveButton.disabled = false;
                testButton.disabled = false;
            }
        });

        testButton.addEventListener("click", async () => {
            testButton.disabled = true;
            saveButton.disabled = true;
            try {
                fill(await testBusinessMailConfiguration());
                window.alert("Prueba enviada al correo de envío configurado.");
            }
            catch (error) {
                console.error("Error testing business mail configuration:", error);
                window.alert("No se pudo probar la conexión. Revise los datos SMTP y guarde nuevamente si hizo cambios.");
            }
            finally {
                testButton.disabled = false;
                saveButton.disabled = false;
            }
        });
    }
}
