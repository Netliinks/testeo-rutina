import { generateFileSimpleXls, generateFileSimpleCsv } from "../tools.js";
import { getReportLogoDataUrl } from "./reportLogoHelper.js";
export const exportFixedPdf = async (ar, start, end) => {
    // @ts-ignore
    window.jsPDF = window.jspdf.jsPDF;
    // @ts-ignore
    var doc = new jsPDF('l');
    const reportLogoUrl = await getReportLogoDataUrl();
    if (reportLogoUrl && reportLogoUrl.trim().length > 0) {
        try {
            doc.addImage(reportLogoUrl, reportLogoUrl.startsWith("data:image/jpeg") ? "JPEG" : "PNG", 10, 10, 50, 15);
        } catch (e) {
            console.warn("Error agregando logotipo del reporte:", e);
        }
    }
    doc.setDrawColor(0, 0, 128);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(0, 0, 128);
    doc.setFontSize(25);
    doc.text(10, 40, `Consignas Fijas`);
    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'italic');
    doc.text(220, 40, `Fecha: Desde ${start} Hasta ${end}`);
    //construimos cabecera del csv
    doc.setFont(undefined, 'bold');
    doc.line(5, 45, 290, 45);
    doc.setFillColor(210, 210, 210);
    doc.rect(5, 45, 285, 10, 'F');
    doc.text(10, 50, "Nombre");
    //doc.text(110, 50, "Hora");
    doc.text(110, 50, "Usuario");//130
    doc.text(170, 50, "Tipo");
    doc.line(5, 55, 290, 55);
    let row = 60;
    let lineas = 0;
    let pagina = 1;
    doc.setTextColor(0, 0, 128);
    doc.text(10, 200, `Página ${pagina}`);
    //resto del contenido
    for (let i = 0; i < ar.length; i++) {
        let fixed = ar[i];
        // @ts-ignore
        //if (fixed.creationDate >= start && fixed.creationDate <= end) {
            doc.setFontSize(9);
            doc.setFont(undefined, 'normal');
            doc.setTextColor(0, 0, 0);
            doc.text(10, row, `${fixed.name}`);
            //doc.text(110, row, `${fixed.execTime}`);
            doc.text(110, row, `${fixed.user?.firstName ?? ''} ${fixed.user?.lastName ?? ''}`);//130
            doc.text(170, row, `${verifyUserType(fixed.user.userType)}`);
            
            row += 5;
            let limitLineas = 33;
            if (pagina == 1)
                limitLineas = 26;
            if (lineas >= limitLineas) {
                doc.addPage();
                lineas = 0;
                row = 30;
                pagina += 1;
                doc.setFont(undefined, 'bold');
                doc.setFontSize(10);
                //construimos cabecera del csv
                doc.line(5, 15, 290, 15);
                doc.setFillColor(210, 210, 210);
                doc.rect(5, 15, 285, 10, 'F');
                doc.text(10, 20, "Nombre");   
                doc.text(90, 20, "Fecha");
                //doc.text(110, 20, "Hora");
                doc.text(110, 20, "Usuario");//130
                doc.text(170, 20, "Tipo");
                doc.line(5, 25, 290, 25);
                doc.setTextColor(0, 0, 128);
                doc.text(10, 200, `Página ${pagina}`);
            }
            lineas++;
        //}
    }
    // Save the PDF
    var d = new Date();
    var title = "log_Fijas_" + d.getDate() + "_" + (d.getMonth() + 1) + "_" + d.getFullYear() + `.pdf`;
    doc.save(title);
};
export const exportFixedCsv = (ar, start, end) => {
    let rows = [];
    for (let i = 0; i < ar.length; i++) {
        let fixed = ar[i];
        // @ts-ignore
        //if (fixed.creationDate >= start && fixed.creationDate <= end) {
            let obj = {
                "Empresa": `${fixed?.customer?.name.split("\n").join("(salto)")}`,
                "Fecha ingreso": `${fixed?.startDate ?? ''}`,
                "Hora ingreso": `${fixed?.startTime ?? ''}`,
                "Usuario": `${fixed?.user?.username ?? ''}`,
                //"Hora Ejecución": `${fixed.execTime}`,
                "Observación": `${fixed?.name ?? ''}`,
            };
            rows.push(obj);
        //}
    }
    generateFileSimpleCsv(rows, "Fijas", "csv");
};
export const exportFixedXls = (ar, start, end) => {
    let rows = [];
    for (let i = 0; i < ar.length; i++) {
        let fixed = ar[i];
        // @ts-ignore
        //if (fixed.creationDate >= start && fixed.creationDate <= end) {
            let obj = {
                "Empresa": `${fixed?.customer?.name.split("\n").join("(salto)")}`,
                "Fecha ingreso": `${fixed?.startDate ?? ''}`,
                "Hora ingreso": `${fixed?.startTime ?? ''}`,
                "Usuario": `${fixed?.user?.username ?? ''}`,
                //"Hora Ejecución": `${fixed.execTime}`,
                "Observación": `${fixed?.name ?? ''}`,
            };
            rows.push(obj);
        //}
    }
    generateFileSimpleXls(rows, "Fijas", "xls");
};
const generateFile = (ar, title, extension) => {
    //comprobamos compatibilidad
    if (window.Blob && (window.URL || window.webkitURL)) {
        var contenido = "", d = new Date(), blob, reader, save, clicEvent;
        //creamos contenido del archivo
        for (var i = 0; i < ar.length; i++) {
            //construimos cabecera del csv
            if (i == 0)
                contenido += Object.keys(ar[i]).join(";") + "\n";
            //resto del contenido
            contenido += Object.keys(ar[i]).map(function (key) {
                return ar[i][key];
            }).join(";") + "\n";
        }
        //creamos el blob
        blob = new Blob(["\ufeff", contenido], { type: `text/${extension}` });
        //creamos el reader
        // @ts-ignore
        var reader = new FileReader();
        reader.onload = function (event) {
            //escuchamos su evento load y creamos un enlace en dom
            save = document.createElement('a');
            // @ts-ignore
            save.href = event.target.result;
            save.target = '_blank';
            //aquí le damos nombre al archivo
            save.download = "log_" + title + "_" + d.getDate() + "_" + (d.getMonth() + 1) + "_" + d.getFullYear() + `.${extension}`;
            try {
                //creamos un evento click
                clicEvent = new MouseEvent('click', {
                    'view': window,
                    'bubbles': true,
                    'cancelable': true
                });
            }
            catch (e) {
                //si llega aquí es que probablemente implemente la forma antigua de crear un enlace
                clicEvent = document.createEvent("MouseEvent");
                // @ts-ignore
                clicEvent.click();
            }
            //disparamos el evento
            save.dispatchEvent(clicEvent);
            //liberamos el objeto window.URL
            (window.URL || window.webkitURL).revokeObjectURL(save.href);
        };
        //leemos como url
        reader.readAsDataURL(blob);
    }
    else {
        //el navegador no admite esta opción
        alert("Su navegador no permite esta acción");
    }
};
const verifyUserType = (userType) => {
    if (userType == 'CUSTOMER') {
        return 'Cliente';
    }
    else if (userType == 'GUARD') {
        return 'Guardia';
    }
    else if (userType == 'EMPLOYEE') {
        return 'Empleado';
    }
    else if (userType == 'CONTRACTOR') {
        return 'Contratista';
    }
    else {
        return userType;
    }
};
